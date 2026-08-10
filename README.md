# ☁️ NubeStore — Serverless AI Agent

A fully serverless music-store chatbot powered by **Amazon Bedrock**, **AWS Lambda with response streaming**, and the **Strands Agents SDK**. The agent handles natural-language questions about product catalog, stock availability, shipping times, and coupon codes — chaining multiple tools in a single turn when needed.

---

## What it does

A customer opens the store page and interacts with a floating chat widget. Each message is streamed token-by-token from a Lambda function running an AI agent loop. The agent decides which tools to call, calls them, and streams the final answer back — all in one HTTP response.

**Agent tools:**

| Tool | What it does |
|---|---|
| `look_up_product` | Scans the DynamoDB product catalog by name |
| `check_stock` | Returns in-stock status and quantity for a product |
| `check_shipping` | Looks up estimated delivery days to a country |
| `apply_discount` | Applies a coupon code and computes the final price |

---

## Architecture

### Request flow

```mermaid
sequenceDiagram
    actor User as Browser
    participant APIGW as API Gateway
    participant Lambda as Lambda (nube-agent)
    participant Bedrock as Amazon Bedrock<br/>(Claude Haiku 4.5)
    participant DDB as DynamoDB

    User->>APIGW: GET /
    APIGW->>Lambda: invoke (streaming)
    Lambda-->>User: HTML page (streamed)

    User->>APIGW: POST /chat  {message, sessionId}
    APIGW->>Lambda: invoke (streaming)
    Lambda->>DDB: GetItem — load session history
    Lambda->>Bedrock: stream message + history + tools
    loop tool calls
        Bedrock-->>Lambda: tool_use event
        Lambda->>DDB: Scan product-catalog  (look_up / check_stock)
        DDB-->>Lambda: items
        Lambda->>Bedrock: tool_result
    end
    Bedrock-->>Lambda: text tokens
    Lambda-->>User: NDJSON chunks (streamed)
    Lambda->>DDB: PutItem — save updated history
```

### Infrastructure

```mermaid
graph TD
    subgraph Browser
        UI[Store page + Chat widget]
    end

    subgraph AWS
        subgraph API Gateway
            ROOT["GET /"]
            CHAT["POST /chat"]
        end

        subgraph Lambda
            FN["nube-agent<br/>Node.js 22 · arm64 · 512 MB"]
        end

        subgraph Amazon Bedrock
            MODEL["Claude Haiku 4.5<br/>(claude-haiku-4-5-20251001)"]
        end

        subgraph DynamoDB
            PROD["product-catalog<br/>(read-only)"]
            SESS["agent-sessions<br/>(TTL 24 h)"]
        end

        CW["CloudWatch Logs<br/>/aws/apigateway/nube-agent"]
    end

    UI -->|HTTP GET| ROOT
    UI -->|HTTP POST streaming| CHAT
    ROOT -->|AWS_PROXY streaming| FN
    CHAT -->|AWS_PROXY streaming| FN
    FN -->|InvokeModel streaming| MODEL
    FN -->|Scan / GetItem| PROD
    FN -->|GetItem / PutItem| SESS
    APIGW -->|access logs| CW
```

### Session memory

Every browser tab gets a random `sessionId`. Conversation history is persisted in the `agent-sessions` DynamoDB table and loaded at the start of each request, so the agent remembers what was said earlier in the same tab. Items expire automatically after 24 hours via DynamoDB TTL.

---

## Project structure

```
workshop/
├── template.yaml          # SAM template — full infrastructure definition
├── samconfig.toml         # SAM defaults (stack name, capabilities, sync config)
└── src/
    ├── index.mjs          # Lambda handler — routes GET / and POST /chat
    ├── agent.mjs          # Agent definition, tools, session load/save
    ├── chat-page.mjs      # Store frontend (served as a string from Lambda)
    └── package.json       # Node dependencies
```

---

## Running locally with AWS SAM

### Prerequisites

- [AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html)
- [Node.js 22](https://nodejs.org/)
- AWS credentials configured (`aws configure` or environment variables)
- The `product-catalog` and `agent-sessions` DynamoDB tables must exist in your AWS account

### Install dependencies

```bash
cd src
npm install
cd ..
```

### Build

```bash
sam build
```

### Deploy to AWS

First deploy (creates the stack):

```bash
sam deploy --guided
```

Subsequent deploys:

```bash
sam deploy
```

### Hot-reload during development (sam sync)

`sam sync` watches for file changes and pushes them to the live Lambda in seconds — no full CloudFormation cycle needed:

```bash
sam sync --stack-name nube-agent --watch
```

After saving any file under `src/`, the function updates in ~5 seconds. The terminal shows which resources were synced.

> **Note:** `samconfig.toml` already sets `watch = true` and `skip_deploy_sync = true`, so you can also just run `sam sync`.

### Get the URL

```bash
aws cloudformation describe-stacks \
  --stack-name nube-agent \
  --query "Stacks[0].Outputs[?OutputKey=='ChatPage'].OutputValue" \
  --output text
```

---

## AWS services used

| Service | Role |
|---|---|
| **AWS Lambda** | Runs the agent; uses response-streaming mode to push tokens to the browser as they arrive |
| **Amazon API Gateway** | REST API with `ResponseTransferMode: STREAM` — passes the Lambda stream straight to the client |
| **Amazon Bedrock** | Hosts Claude Haiku 4.5; called via the Strands SDK with streaming enabled |
| **Amazon DynamoDB** | Two tables: `product-catalog` (store inventory) and `agent-sessions` (per-tab conversation history with TTL) |
| **AWS CloudWatch Logs** | API Gateway access logs, 7-day retention |
| **AWS SAM** | Builds and deploys the stack; `sam sync` hot-reloads code changes |

---

## Key dependencies

| Package | Purpose |
|---|---|
| `@strands-agents/sdk` | Agent loop, tool definition, Bedrock streaming |
| `@aws-sdk/client-dynamodb` + `lib-dynamodb` | DynamoDB access |
| `zod` | Tool input schema validation |

---

## IAM notes

The Lambda function runs under a pre-created execution role (`nube-agent-execution-role`) that has permissions for Bedrock model invocation, DynamoDB read/write on the two tables, and CloudWatch Logs. When deploying to a fresh account, any new IAM role must include the permissions boundary:

```
arn:aws:iam::<ACCOUNT_ID>:policy/hackathon-boundary
```
