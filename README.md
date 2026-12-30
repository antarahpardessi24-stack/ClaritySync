# ClaritySync

### Every project begins with clarity.

**ClaritySync** is an AI-assisted project communication and requirements management platform designed to help freelancers transform unstructured client requests into clear, organised and actionable project briefs.

It helps identify missing information, detect ambiguous instructions, generate clarification questions and establish clearer project expectations before work begins.

<p align="center">
  <a href="https://clarity-sync-six.vercel.app/"><strong>🌐 Visit Live Application</strong></a>
</p>

---

## 🚀 Live Application

| Resource | Link |
|---|---|
| **Live Website** | https://clarity-sync-six.vercel.app/ |
| **GitHub Repository** | https://github.com/antarahpardessi24-stack/ClaritySync |
| **Backend API** | https://claritysync-7iou.onrender.com |
| **API Documentation** | https://claritysync-7iou.onrender.com/docs |

---

## 📌 About the Project

Freelancers often receive project requirements through emails, messages and other communication channels. These requests may contain incomplete instructions, unclear expectations, missing deliverables or undefined deadlines.

Misunderstandings at the beginning of a project can lead to scope confusion, unnecessary revisions and communication problems.

**ClaritySync** addresses this problem by analysing client requests and converting them into structured project information.

The platform uses Google's Gemini API to assist with requirement analysis, identify expectation gaps and generate useful clarification questions. Freelancers can review and edit the generated information before using it.

ClaritySync provides a public workspace, allowing visitors to access its project features without mandatory login or registration.

---

## ✨ Key Features

- **AI-Powered Requirement Analysis:** Analyse original client requests and extract important project information.
- **Requirement Classification:** Organise findings into Confirmed, Unclear and Missing categories.
- **Ambiguity Detection:** Identify vague instructions and expectations that need clarification.
- **Clarification Questions:** Generate relevant questions to help freelancers obtain missing project information.
- **Editable Project Brief:** Generate and edit structured briefs covering objectives, scope, timelines, responsibilities and acceptance criteria.
- **Deliverables Checklist:** Convert project requirements into actionable checklist items and track completion.
- **Calendar Management:** Organise project deadlines, milestones, meetings and reminders.
- **Public Workspace:** Access the main ClaritySync features without login or account creation.
- **Responsive Interface:** Use the platform through a clean interface designed for desktop and mobile screens.

---

## ⚙️ How It Works

**1. Submit a Client Request**

The freelancer pastes the original project instructions into ClaritySync.

**2. Analyse Requirements**

The AI processes the request and identifies confirmed, unclear and missing information.

**3. Identify Expectation Gaps**

The platform highlights vague instructions and requirements that need further clarification.

**4. Generate Clarification Questions**

ClaritySync suggests relevant questions that can be discussed with the client before the project begins.

**5. Create a Structured Project Brief**

The analysis is transformed into an editable project brief containing objectives, scope, timelines, responsibilities and acceptance criteria.

**6. Organise Project Deliverables**

Freelancers can review the generated deliverables checklist and organise project commitments using the calendar.

---

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | CSS |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Database | PostgreSQL, Neon |
| ORM | SQLAlchemy |
| Data Validation | Pydantic |
| API Communication | REST API |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |

---

## 🏗️ System Architecture

ClaritySync follows a frontend-backend architecture. The frontend communicates with the FastAPI backend through REST API requests. The backend processes requests, interacts with the Gemini API and stores project information in PostgreSQL.

```text
                  USER
                    |
                    |
             React + Vite
               FRONTEND
                (Vercel)
                    |
                    |
                REST API
                    |
                    |
                FastAPI
                BACKEND
                (Render)
                /      \
               /        \
              /          \
       PostgreSQL      Gemini API
         (Neon)         (Google)
```

### Architecture Components

- **Frontend:** Provides the user interface for submitting project requests, reviewing AI analysis, managing briefs and using the calendar.
- **Backend:** Handles API requests, application logic, validation and database operations.
- **Gemini API:** Processes project requirements and assists with AI-powered analysis and brief generation.
- **PostgreSQL:** Stores project analyses and calendar information.
- **Vercel:** Hosts the frontend application.
- **Render:** Hosts the backend API.

---

## 📂 Project Structure

```text
ClaritySync/
│
├── backend/
│   ├── main.py
│   ├── auth.py
│   ├── database.py
│   ├── models.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│
├── .gitignore
└── README.md
```

---

## 💻 Installation and Local Setup

### Prerequisites

Make sure you have the following installed:

- Python 3
- Node.js and npm
- PostgreSQL
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/antarahpardessi24-stack/ClaritySync.git
```

Navigate to the project directory:

```bash
cd ClaritySync
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend directory:

```env
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=claritysync

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_configured_gemini_model

JWT_SECRET_KEY=your_secure_random_secret
```

Start the backend server:

```bash
python -m uvicorn main:app --reload --port 8000
```

Backend API:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the local development URL displayed in your terminal, usually:

```text
http://localhost:5173
```

---

## ☁️ Deployment

ClaritySync is deployed using separate frontend and backend hosting services.

### Frontend — Vercel

The React and Vite frontend is deployed on Vercel.

**Live URL:**  
https://clarity-sync-six.vercel.app/

### Backend — Render

The Python FastAPI backend is deployed on Render.

**Backend URL:**  
https://claritysync-7iou.onrender.com

**API Documentation:**  
https://claritysync-7iou.onrender.com/docs

### Database — Neon PostgreSQL

The production database is hosted using Neon PostgreSQL.

### Deployment Workflow

1. Push the latest code changes to the GitHub repository.
2. Vercel builds and deploys the frontend.
3. Render builds and deploys the backend.
4. The frontend communicates with the backend through the configured API URL.
5. The backend connects to PostgreSQL and the Gemini API using server-side environment variables.

---

## 🔐 Security and Data Handling

- Sensitive configuration values are stored in environment variables.
- API keys and database credentials are kept on the backend.
- The `.env` file should never be committed to GitHub.
- AI-generated information should be reviewed before being used as final project requirements.
- The current public workspace is shared between anonymous visitors. Project analyses and calendar information in this workspace are not private.

**Important:** Do not submit confidential client information, passwords, payment details or other sensitive data to the public workspace.

---

## 🎯 Project Objective

The primary objective of ClaritySync is to reduce misunderstandings between freelancers and clients by making project requirements more structured, transparent and easier to review.

It aims to:

- Identify unclear and incomplete project requirements.
- Reduce communication gaps before project execution.
- Help freelancers ask better clarification questions.
- Convert unstructured messages into actionable project briefs.
- Organise deliverables, deadlines and project commitments.

**The goal is simple: Better conversations. Clearer projects.**

---

## 👩‍💻 Developer

**Antarah Pardessi**

B.Sc. Data Science Student | AI & Data Science Enthusiast

- **GitHub:** https://github.com/antarahpardessi24-stack
- **LinkedIn:** https://www.linkedin.com/in/antarah-pardessi-652a24456/

---

<p align="center">

### ClaritySync

*Better conversations. Clearer projects.*

**Every project begins with clarity.**

</p>
