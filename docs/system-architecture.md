
# ClaritySync — System Architecture

## 1. Architecture Overview

ClaritySync follows a frontend-backend architecture.

The frontend collects project requests and displays results.
The backend processes requests and communicates with the Gemini API.
Pydantic validates the AI response before it is returned to the frontend.

## 2. Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS

### Backend
- Python
- FastAPI
- Pydantic

### AI Engine
- Google Gemini API

### Storage
- Browser Local Storage

### Deployment Plan
- Frontend: Vercel
- Backend: Render

## 3. System Components

### Frontend
Responsible for:
- Collecting client project requests.
- Displaying requirement classifications.
- Showing clarification questions.
- Displaying editable project briefs.
- Managing review and approval screens.

### Backend
Responsible for:
- Receiving frontend requests.
- Communicating with Gemini.
- Validating AI-generated responses.
- Detecting unsupported assumptions.
- Managing project brief operations.

### Gemini API
Responsible for:
- Requirement extraction.
- Requirement classification.
- Ambiguity detection.
- Contradiction detection.
- Clarification question generation.
- Project brief generation.

### Pydantic Validation
Responsible for:
- Checking response structure.
- Validating required fields.
- Checking allowed classification values.
- Ensuring confirmed requirements include evidence.

## 4. Data Flow

1. Client enters a project request.
2. Frontend sends the request to FastAPI.
3. FastAPI sends the analysis instruction to Gemini.
4. Gemini returns structured analysis.
5. Pydantic validates the response.
6. Backend returns validated results.
7. Frontend displays the analysis.
8. Client answers clarification questions.
9. ClaritySync generates an editable project brief.
10. Client and freelancer review the brief.
11. Changes and approvals are recorded.

## 5. Security Considerations

- Keep the Gemini API key on the backend.
- Store API keys in environment variables.
- Never expose secrets in frontend code.
- Validate incoming user inputs.
- Handle API errors safely.
- Avoid storing unnecessary personal information.

## 6. Important Design Principle

Gemini generates the analysis, but Python validation controls whether the response satisfies the application's rules.

The system must never treat unsupported assumptions as confirmed requirements.
