# Axiom AI

AI-powered coding mentor platform that forces developers to think through their logic before writing code.

Axiom AI evaluates problem-solving approaches using LLM-powered feedback loops, helping users improve algorithmic thinking, optimization strategies, and software engineering fundamentals before unlocking the coding environment.

---

# 🚀 Features

- 🧠 Explain-before-code workflow
- 🤖 AI-powered logical reasoning evaluation
- 📊 Dynamic scoring system
- 🔍 AI extraction of:
  - Core concepts
  - Expected logic steps
  - Difficulty level
- 🔒 Locked editor progression system
- ⚡ Real-time feedback generation
- 🎨 Modern developer-focused UI
- 🧩 Modular full-stack architecture

---

# 🛠️ Tech Stack

## Frontend
- React.js
- React Router
- JavaScript
- CSS Modules / Normal CSS

## Backend
- Node.js
- Express.js
- OpenRouter API
- DeepSeek Chat Model

## Tooling
- GitHub Actions (CI Pipeline)
- REST APIs
- Modular Route-Controller-Service Architecture

---

# 📂 Project Structure

```bash
axiom-ai/
│
├── frontend/
│
├── backend/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
└── README.md
```

---

# ⚙️ Environment Variables

Create a `.env` file inside the backend folder:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
PORT=5000
FRONTEND_URL=http://localhost:5173
```

`FRONTEND_URL` is the only origin the backend accepts cross-origin browser requests from (CORS).

Create a `.env` file inside the frontend folder:

```env
VITE_BACKEND_URL=http://localhost:5000
```

`VITE_BACKEND_URL` is the backend the frontend sends API requests to. Vite reads it at build time, so restart the dev server or rebuild after changing it.

---

# 🚀 Installation

## 1️⃣ Clone Repository

```bash
git clone <repo-url>
cd axiom-ai
```

---

## 2️⃣ Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## 3️⃣ Install Backend Dependencies

```bash
cd ../backend
npm install
```

---

# ▶️ Running the Project

## Start Backend

```bash
cd backend
npm run dev
```

---

## Start Frontend

```bash
cd frontend
npm run dev
```

---

# 🔌 API Endpoints

## Validate Problem

Checks that the submitted text is a coding question before the user can move on to the approach step.

### POST

```http
POST /api/validate-problem
```

### Request Body

```json
{
  "problem": "hello hello"
}
```

### Response

```json
{
  "valid": false,
  "reason": "Please describe a programming problem you want to solve."
}
```

---

## Review User Approach

### POST

```http
POST /api/review-approach
```

### Request Body

```json
{
  "problem": "Two Sum Problem",
  "approach": "I will use a hashmap..."
}
```

### Response

```json
{
  "score": 8,
  "feedback": "Good optimization strategy.",
  "missing": [
    "Edge case handling"
  ],
  "improvements": [
    "Mention time complexity"
  ],
  "difficulty": "Medium",
  "coreConcepts": [
    "Hash Maps",
    "Optimization"
  ],
  "expectedLogicSteps": [
    "Understand constraints",
    "Choose optimal structure"
  ],
  "passed": true
}
```

---

# 🧠 Workflow

```text
Define Problem
      ↓
Explain Approach
      ↓
AI Evaluation
      ↓
Feedback + Score
      ↓
Unlock Code Editor
```

---

# 🎯 Vision

Axiom AI aims to shift coding education away from blind memorization and toward structured engineering thinking by making logical reasoning a required step before implementation.

---

# 👨‍💻 Author

Built by Emika Sandina
