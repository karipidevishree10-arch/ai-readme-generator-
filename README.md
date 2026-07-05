# AI README Generator

## 📌 The Problem

As a student and developer, I frequently create new projects for assignments and personal work. Every project requires a well-structured README file explaining the project, features, installation steps, usage, and technologies used. Writing these README files manually takes around 20–30 minutes every time, even though the structure is similar.

To solve this problem, I built an AI README Generator that automatically creates a professional README from a few project details.

---

## 🚀 What It Does

The AI README Generator allows users to enter basic project information such as:

- Project Name
- Project Description
- Features
- Technologies Used
- Installation Steps
- Usage Instructions

The frontend sends this information to the backend.

The backend securely calls the OpenRouter AI API using the **openai/gpt-4o-mini** model.

The AI generates a professional, well-formatted Markdown README, which is then displayed to the user.

---

## ✨ Features

- AI-generated professional README
- Clean and responsive user interface
- Express.js backend
- Secure API integration
- Backend-only AI API calls
- Loading indicator while generating
- Error handling for failed requests

---

## 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Node.js
- Express.js
- CORS
- Dotenv

### AI

- OpenRouter API
- Model: **openai/gpt-4o-mini**

---

## 📂 Folder Structure

```
AI-README-Generator/

│
├── backend/
│   ├── routes/
│   │   └── generate.js
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── assets/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
└── README.md
```

---

## 🤖 AI Integration

**API**

OpenRouter API

**Model**

openai/gpt-4o-mini

**Location**

```
backend/routes/generate.js
```

**Function**

```
generateREADME()
```

The backend receives project details from the frontend, creates a structured prompt, sends it to the AI model, and returns the generated README to the frontend.

The API key is stored securely in the backend `.env` file and is never exposed to the frontend.

---

## ❌ What I Intentionally Excluded

### User Authentication

I did not add login/signup because the application is intended for quick one-time README generation.

### Download as PDF

Only Markdown generation is supported because README files are primarily used in GitHub repositories.

### README Templates

The AI automatically creates different README structures, so fixed templates were not necessary.

---

## 💰 Monthly Cost Calculation

### Model

openai/gpt-4o-mini

### Pricing

Input Tokens

$0.15 per 1 Million Tokens

Output Tokens

$0.60 per 1 Million Tokens

### Average Usage

Input

600 Tokens

Output

400 Tokens

### Cost Per Request

Input Cost

```
600 / 1,000,000 × $0.15
= $0.000090
```

Output Cost

```
400 / 1,000,000 × $0.60
= $0.000240
```

Total Cost Per Request

```
$0.000090 + $0.000240
= $0.000330
```

Expected Requests Per Month

```
300
```

Monthly Cost

```
300 × $0.000330
= $0.099
≈ $0.10 per month
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend

```bash
cd backend
npm install
```

Create a `.env` file

```
OPENROUTER_API_KEY=your_api_key
PORT=3000
```

Start backend

```bash
npm start
```

---

### Frontend

Open

```
frontend/index.html
```

using Live Server or any static web server.

---

## 📸 Usage

1. Open the application.

2. Enter your project details.

3. Click **Generate README**.

4. Wait for the AI response.

5. Copy the generated Markdown into your GitHub repository.

---

## 🔒 Security

- API key stored in backend `.env`
- No API keys exposed in frontend
- AI requests handled only through Express backend

---

## 🌐 Live Deployment

**Frontend**

```
https://your-frontend-url
```

**Backend**

```
[https://your-backend-urlhttps://ai-readme-generator-dw6r.onrender.com
](https://ai-readme-generator-dw6r.onrender.com)```

---

## 👨‍💻 Author

**Karipireddi Devi Shree Prakash**

B.Tech Student

AI README Generator Project
