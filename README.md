# ClaritySync

### From Miscommunication to Mutual Understanding.

**ClaritySync** is an AI-assisted client–freelancer collaboration and project alignment platform developed for the **CodePulse Hackathon**.

It helps freelancers transform unstructured client requests into clear, organised and actionable project briefs. By identifying confirmed requirements, unclear instructions and missing decisions, ClaritySync helps reduce misunderstandings before project work begins.

<p align="center">
  <a href="https://clarity-sync-six.vercel.app/"><strong>🌐 Explore Live Application</strong></a>
</p>

---

## 🏆 Hackathon Information

| Detail | Information |
|---|---|
| Hackathon | CodePulse Hackathon |
| Problem Statement | BriefReady |
| Project | ClaritySync |
| Participation | Individual / Solo |
| Developer | Antarah Pardessi |
| Institution | MIT World Peace University, Pune |
| Programme | B.Sc. Data Science |

## 🔗 Project Links

- **Live Application:** https://clarity-sync-six.vercel.app/
- **GitHub Repository:** https://github.com/antarahpardessi24-stack/ClaritySync
- **Backend API:** https://claritysync-7iou.onrender.com
- **API Documentation:** https://claritysync-7iou.onrender.com/docs

---

## 🎯 Problem Statement

Freelancers and small teams often receive project requests through emails and chats without clearly defined requirements, deliverables, timelines or expectations.

For example:

*"Build a modern website for my business and finish it ASAP."*

This request leaves important questions unanswered:

- How many pages are required?
- What does modern mean to the client?
- Which functionalities should be included?
- Who will provide the content and images?
- What is the actual delivery deadline?
- How many revisions are included?

When these details are not clarified, clients and freelancers may develop different expectations, resulting in repeated revisions, scope confusion and delayed projects.

## 💡 Our Solution

ClaritySync analyses the original client request and converts it into a structured project review.

It organises requirements into three categories:

- **Confirmed:** Requirements explicitly supported by the original request.
- **Unclear:** Vague instructions or information that needs clarification.
- **Missing:** Important project decisions that have not been specified.

It then generates clarification questions, an editable project brief and a deliverables checklist to help organise the project before work begins.

## ✨ Key Features

- **AI-Powered Requirement Analysis:** Analyses client requests and extracts relevant project information.
- **Requirement Classification:** Separates requirements into Confirmed, Unclear and Missing categories.
- **Ambiguity Detection:** Highlights vague instructions and unclear expectations.
- **Missing Information Identification:** Identifies important details that the client has not provided.
- **Clarification Questions:** Generates relevant questions to help freelancers clarify project expectations.
- **Editable Project Brief:** Creates a structured brief covering objectives, scope, timelines and responsibilities.
- **Deliverables Checklist:** Converts project requirements into an organised checklist.
- **Project Calendar:** Helps organise deadlines, milestones, meetings and reminders.
- **Public Workspace:** Allows visitors to access the platform without mandatory login or registration.
- **About Us:** Explains the purpose, approach and vision behind ClaritySync.

## ⚙️ How It Works

1. **Submit:** Paste the original client project request.
2. **Analyse:** The AI processes the request and extracts project information.
3. **Classify:** Requirements are organised into Confirmed, Unclear and Missing categories.
4. **Identify Gaps:** Review ambiguous instructions and missing information.
5. **Clarify:** Generate questions that can be discussed with the client.
6. **Create a Brief:** Generate and edit a structured project brief.
7. **Organise:** Review the deliverables checklist and manage project dates through the calendar.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS, CSS |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Database | PostgreSQL |
| Database Hosting | Neon |
| ORM | SQLAlchemy |
| Data Validation | Pydantic |
| API | REST API |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git and GitHub |

## 🏗️ System Architecture

ClaritySync uses a frontend and backend architecture. The frontend sends project requests to the FastAPI backend, which handles AI integration, application logic and database operations.

```text
                  USER
                    |
                    v
              REACT FRONTEND
                 (Vercel)
                    |
                    v
                REST API
                    |
                    v
              FASTAPI BACKEND
                 (Render)
                /          \
               v            v
         GEMINI API     POSTGRESQL
          (Google)        (Neon)
```

## 🚀 Deployment

ClaritySync is deployed using:

- **Vercel:** Hosts the React frontend.
- **Render:** Hosts the FastAPI backend.
- **Neon:** Provides the PostgreSQL database.
- **Google Gemini API:** Supports AI-powered project requirement analysis.

The deployed application is accessible through the live website link above.

## 🔐 Privacy and Data Handling

- API credentials and sensitive configuration are maintained through backend environment variables.
- The public workspace is shared between anonymous visitors.
- Project information entered into the shared workspace should not contain confidential client details.
- AI-generated results should be reviewed before being treated as final project requirements.

## 🎯 Project Objective

The objective of ClaritySync is to prevent project misunderstandings before they become costly conflicts.

It aims to:

- Improve communication between clients and freelancers.
- Identify missing and unclear project requirements.
- Reduce unnecessary revisions and scope confusion.
- Establish clearer project expectations.
- Transform unstructured requests into organised project documentation.

## 👩‍💻 Developer and Contribution

**Antarah Pardessi**  
Individual / Solo Participant — CodePulse Hackathon

Responsible for the complete project development, including:

- Problem research and analysis
- Product planning and UI/UX design
- Frontend development
- Backend development
- Gemini API integration
- Database and application logic
- Testing and debugging
- Deployment and documentation

**GitHub:** https://github.com/antarahpardessi24-stack

**LinkedIn:** https://www.linkedin.com/in/antarah-pardessi-652a24456/

---

<p align="center">

### ClaritySync

**Better conversations. Clearer projects.**

*Every project begins with clarity.*

</p>
