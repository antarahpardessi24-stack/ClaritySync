# ClaritySync

### Every project begins with clarity.

**ClaritySync** is an AI-assisted project communication and requirements management platform designed to help freelancers transform unstructured client requests into clear, organised and actionable project briefs.

It helps freelancers identify missing information, detect ambiguous instructions, generate clarification questions and establish clearer project expectations before starting work.

<p align="center">
  <a href="https://clarity-sync-six.vercel.app/"><strong>🌐 Visit Live Application</strong></a>
</p>

---

## 🚀 Live Application

**Website:** https://clarity-sync-six.vercel.app/

**GitHub Repository:** https://github.com/antarahpardessi24-stack/ClaritySync

**Backend API:** https://claritysync-7iou.onrender.com

**API Documentation:** https://claritysync-7iou.onrender.com/docs

---

## 📌 About the Project

Freelancers often receive project requirements through emails, messages and other communication channels. These requests may contain incomplete instructions, unclear expectations, missing deliverables or undefined deadlines.

Misunderstandings at the beginning of a project can lead to scope confusion, unnecessary revisions and communication problems.

ClaritySync addresses this problem by analysing client requests and converting them into structured project information.

The platform uses AI to assist with requirement analysis while allowing freelancers to review, edit and make decisions about the generated information.

## ✨ Key Features

- **AI-Powered Requirement Analysis:** Analyse original client requests and extract important project information.
- **Requirement Classification:** Organise findings into Confirmed, Unclear and Missing categories.
- **Ambiguity Detection:** Identify vague instructions and expectations that need clarification.
- **Contradiction Detection:** Highlight conflicting requirements in project communication.
- **Evidence Checking:** Connect identified requirements with supporting information from the original request.
- **Clarification Questions:** Generate prioritised questions to help freelancers obtain missing project information.
- **Editable Project Brief:** Generate and edit structured briefs covering objectives, scope, timelines, responsibilities and acceptance criteria.
- **Deliverables Checklist:** Review project deliverables and track checklist items.
- **Calendar Management:** Manage deadlines, milestones, meetings and reminders.
- **User Authentication:** Secure freelancer registration and login using JWT-based authentication.
- **Personal Dashboard:** Access saved project analyses and account-specific calendar information.

## ⚙️ How It Works

1. **Submit a Client Request**  
   The freelancer pastes the original project instructions into ClaritySync.

2. **Analyse Requirements**  
   The system processes the request and identifies confirmed, unclear and missing information.

3. **Identify Expectation Gaps**  
   Ambiguous instructions and potential contradictions are highlighted.

4. **Generate Clarification Questions**  
   The platform suggests questions that freelancers can discuss with clients.

5. **Create a Structured Project Brief**  
   The analysis is transformed into an editable project brief.

6. **Organise Project Deliverables**  
   Freelancers can review deliverables and organise project commitments using the calendar.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Database | PostgreSQL, Neon |
| ORM | SQLAlchemy |
| Data Validation | Pydantic |
| Authentication | JWT, Passlib |
| API Communication | REST API |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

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
            /    \
           /      \
          /        \
   PostgreSQL    Gemini API
     (Neon)       (Google)
```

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
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│
├── .gitignore
└── README.md
```

## 💻 Installation and Local Setup

### Prerequisites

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

Install dependencies:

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
GEMINI_MODEL=gemini-3.5-flash-lite

JWT_SECRET_KEY=your_secure_random_secret
```

Start the FastAPI server:

```bash
python -m uvicorn main:app --reload --port 8000
```

Backend API:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL displayed in your terminal, usually:

`http://localhost:5173`

## ☁️ Deployment

ClaritySync is deployed using separate frontend and backend services.

**Frontend — Vercel**

https://clarity-sync-six.vercel.app/

**Backend — Render**

https://claritysync-7iou.onrender.com

**Database — Neon PostgreSQL**

The production database is hosted on Neon PostgreSQL.

The frontend communicates with the backend using the `VITE_API_URL` environment variable. Backend credentials and API keys are configured separately in the backend hosting environment.

## 🔐 Security

- JWT-based authentication.
- Password hashing.
- Account-specific access to saved project data.
- Environment variables for sensitive configuration.
- Backend database connection kept separate from frontend code.
- Human review of AI-generated project information.

**Important:** Never upload `.env` files, database credentials, API keys or JWT secrets to GitHub.

## 🎯 Project Objective

The primary objective of ClaritySync is to reduce misunderstandings between freelancers and clients by making project requirements more structured, transparent and easier to review.

It aims to make project communication more effective and help freelancers begin their work with better-defined expectations.

## 👩‍💻 Developer

**Antarah Pardessi**

- GitHub: https://github.com/antarahpardessi24-stack
- LinkedIn: https://www.linkedin.com/in/antarah-pardessi-652a24456/

---

<p align="center">

**ClaritySync**

*Better conversations. Clearer projects.*

**Every project begins with clarity.**

</p>
