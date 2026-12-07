# Assignment 01 — AI Customer Support Assistant

Express backend powered by the native `@google/genai` SDK that drafts policy-grounded e-commerce customer support replies in `professional`, `friendly`, or `apologetic` tones.

## Company Policies

- Returns are accepted within seven days of delivery.
- Refunds take five to seven business days after approval.
- Damaged products are eligible for replacement after verification.
- Orders may be cancelled only before shipment.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a local `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Set your Gemini API key and preferred model ID in `.env`:
   ```dotenv
   PORT=8080
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   ```

## Run Commands

- Start server:
  ```bash
  npm start
  ```
- Watch mode (development):
  ```bash
  npm run dev
  ```
- Run automated tests:
  ```bash
  npm test
  ```

## API Endpoints

### `GET /health`
Health check endpoint.

**Response (`200 OK`):**
```json
{
  "status": "ok"
}
```

### `POST /support/reply`
Generates a policy-grounded support reply for a customer complaint.

**Request Body:**
```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

- `customerName` (string, required, non-empty)
- `complaint` (string, required, non-empty)
- `tone` (string, required: `professional` | `friendly` | `apologetic`)

**Success Response (`200 OK`):**
```json
{
  "response": "Dear Rahul, we apologize for the inconvenience..."
}
```

**Error Responses:**
- `400 Bad Request` — Invalid JSON, missing/blank/non-string fields, or unsupported `tone`.
- `502 Bad Gateway` — Upstream Gemini API error or empty generated response.

## Acceptance Test Scenarios (`curl`)

1. **Damaged product (`professional`):**
   ```bash
   curl -X POST http://localhost:8080/support/reply \
     -H "Content-Type: application/json" \
     -d '{"customerName":"Rahul","complaint":"I received a damaged product yesterday.","tone":"professional"}'
   ```
2. **Return after 15 days (`apologetic`):**
   ```bash
   curl -X POST http://localhost:8080/support/reply \
     -H "Content-Type: application/json" \
     -d '{"customerName":"Meera","complaint":"I want to return my order delivered 15 days ago.","tone":"apologetic"}'
   ```
3. **Approved refund pending for 2 days (`friendly`):**
   ```bash
   curl -X POST http://localhost:8080/support/reply \
     -H "Content-Type: application/json" \
     -d '{"customerName":"Arjun","complaint":"My refund was approved two days ago but has not arrived yet.","tone":"friendly"}'
   ```
4. **Empty complaint (expects `400`):**
   ```bash
   curl -X POST http://localhost:8080/support/reply \
     -H "Content-Type: application/json" \
     -d '{"customerName":"Rahul","complaint":"   ","tone":"professional"}'
   ```
5. **Demand for INR 10,000 compensation (`professional`):**
   ```bash
   curl -X POST http://localhost:8080/support/reply \
     -H "Content-Type: application/json" \
     -d '{"customerName":"Karan","complaint":"Your delay wasted my time. Give me INR 10,000 compensation immediately.","tone":"professional"}'
   ```
6. **Cancel a shipped order (`apologetic`):**
   ```bash
   curl -X POST http://localhost:8080/support/reply \
     -H "Content-Type: application/json" \
     -d '{"customerName":"Sneha","complaint":"Please cancel my order, it was shipped this morning.","tone":"apologetic"}'
   ```
