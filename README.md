# NEWWORK HRM App – Fullstack Take-Home

Stack: Next.js (App Router, TypeScript) · Prisma + SQLite · Tailwind · Zod · JWT cookie auth · (Optional) Hugging Face for feedback polishing.

## Quickstart

```bash
pnpm i   # or npm i / yarn
cp .env.example .env

# DB
pnpm prisma:generate
npx prisma migrate dev --name init
npx prisma db seed

# Run
pnpm dev
# open http://localhost:3000
```

Login via **/login** and pick a seeded user:
- Alice Manager (MANAGER)
- Bob Employee (EMPLOYEE)
- Carol Coworker (COWORKER)

## Notes
- RBAC enforced server-side.
- Coworkers see non-sensitive fields and can leave feedback (with optional AI polish).
- Employees can submit absence requests for themselves.
- Managers (and owners) can edit full profile.

## AI Polish Behavior

- The app first tries **Hugging Face summarization** (`facebook/bart-large-cnn`) using `HUGGINGFACE_API_TOKEN`.
- If the model is unavailable or the token is missing, the app falls back to a **deterministic in-app polisher** (capitalization, spacing, punctuation).

### Test with curl
```bash
export HUGGINGFACE_API_TOKEN=<your_token>
curl -X POST \
  -H "Authorization: Bearer $HUGGINGFACE_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"inputs":"This is a long feedback comment that could be tightened into a concise summary."}' \
  https://api-inference.huggingface.co/models/facebook/bart-large-cnn
```

