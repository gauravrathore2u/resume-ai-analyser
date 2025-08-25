# AI Resume Analyzer

A web application to upload resumes (PDF), extract text, analyze skills and job fit using Google AI Studio LLMs, and store results in PostgreSQL.

## Tech Stack

- Node.js
- Express
- TypeScript
- PostgreSQL
- TypeORM (auto table creation)
- Google AI Studio (Gemini API)

## Features

- Upload resume (PDF)
- Extract text from PDF
- Analyze skills, job fit, and suggestions using LLM
- Store and retrieve analysis results

## Getting Started

### 1. Clone the repository

```sh
git clone <repo-url>
cd "Resume analyser"
```

### 2. Install dependencies

```sh
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and fill in your credentials:

```sh
cp .env.example .env
# Edit .env with your GOOGLE_API_KEY and DATABASE_URL
```

### 4. Run the development server

```sh
npm run dev
```

### 5. API Usage

- `POST /upload` — Upload a PDF resume (form field: `resume`). Returns skill insights, job fit, and suggestions.

## Environment Variables

- `GOOGLE_API_KEY` — Your Google AI Studio API key
- `DATABASE_URL` — PostgreSQL connection string
- `PORT` — (optional) Server port, default 3000

## Notes

- The database table is created automatically by TypeORM.
- Do not commit your `.env` file. Use `.env.example` for sharing config templates.
