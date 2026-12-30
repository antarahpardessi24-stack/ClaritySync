
# ClaritySync — Backend API Specification

## 1. Project Overview
ClaritySync analyses client project requests and converts unclear instructions into structured, editable project briefs.

## 2. Technology
- Python
- FastAPI
- Gemini API
- Pydantic

## 3. API Endpoints

### POST /analyse
Purpose: Analyse the original client request.

### POST /verify-evidence
Purpose: Verify whether each confirmed requirement has supporting evidence.

### POST /detect-conflicts
Purpose: Identify contradictory requirements.

### POST /generate-brief
Purpose: Generate an editable project brief and deliverables checklist.

### PUT /approve-brief
Purpose: Record client and freelancer approvals.

### GET /change-history
Purpose: Retrieve changes made to the project brief.

## 4. Requirement Classification
- Confirmed: Explicitly supported by the original request.
- Unclear: Mentioned but vague or ambiguous.
- Missing: Important information not addressed.

## 5. Validation Rules
- Never invent client requirements.
- Every confirmed requirement must include evidence.
- Missing information must be identified clearly.
- Contradictions must be flagged for clarification.
- Both client and freelancer can review the brief.


## 6. API Request and Response Structure

### Endpoint 1: POST /analyse

**Purpose:** Analyse the client's original project request and identify confirmed, unclear and missing requirements.

**Input:**
- original_request: The client's complete project description.

**Output:**
- original_request
- requirements
- ambiguities
- missing_information
- contradictions
- clarification_questions
- project_brief

**Requirement object:**
- id: Unique requirement ID.
- name: Requirement name.
- status: confirmed, unclear or missing.
- description: Explanation of the requirement.
- evidence: Exact supporting text from the original request.
- reason: Why this classification was assigned.

**Validation rules:**
1. Confirmed requirements must have evidence.
2. Evidence must come from the original request.
3. Unclear requirements must explain the ambiguity.
4. Missing requirements must not be presented as confirmed.
5. Gemini must not invent information.
6. Invalid AI responses must be rejected or corrected before returning them.


### Endpoint 2: POST /verify-evidence

**Purpose:** Verify whether each confirmed requirement is genuinely supported by the client's original project request.

**Input:**
- original_request: Original client message.
- requirements: List of extracted requirements.

**Output:**
- requirement_id: ID of the requirement.
- evidence: Supporting text from the original request.
- is_valid: Whether the evidence supports the requirement.
- verification_status: valid or invalid.
- explanation: Reason for the verification result.

**Validation rules:**
1. Evidence must come from the original request.
2. Evidence must support the actual meaning of the requirement.
3. Valid paraphrasing is allowed.
4. Unsupported assumptions must not be accepted.
5. A confirmed requirement without valid evidence must be rejected or reclassified as unclear or missing.
6. Every invalid result must include an explanation.


### Endpoint 3: POST /detect-conflicts

**Purpose:** Identify conflicting or contradictory requirements in the client's project request.

**Input:**
- original_request: Original client message.
- requirements: Extracted project requirements.

**Output:**
- conflict_id: Unique conflict ID.
- requirement_1: First conflicting requirement.
- requirement_2: Second conflicting requirement.
- evidence_1: Supporting text for the first requirement.
- evidence_2: Supporting text for the second requirement.
- explanation: Why the requirements conflict.
- clarification_question: Question to ask the client.
- status: unresolved or resolved.

**Validation rules:**
1. Both conflicting requirements must have supporting evidence.
2. Do not label unrelated requirements as contradictions.
3. Explain why the instructions conflict.
4. Never choose one conflicting instruction automatically.
5. Generate a clear clarification question.
6. Keep unresolved conflicts visible until the user resolves them.


### Endpoint 4: POST /generate-brief

**Purpose:** Convert analysed requirements into an editable and structured project brief.

**Input:**
- original_request: Original client message.
- requirements: Classified requirements.
- ambiguities: Unclear requirements.
- missing_information: Missing project details.
- contradictions: Detected conflicts.
- clarification_answers: Answers provided by the client.

**Output:**

**Project Brief:**
- project_title: Project name.
- project_overview: Short project description.
- objectives: Main project goals.
- scope: Agreed project requirements.
- deliverables: Expected outputs.
- timeline: Project deadlines.
- responsibilities: Client and freelancer responsibilities.
- acceptance_criteria: Conditions for successful completion.
- pending_questions: Information still requiring clarification.

**Validation rules:**
1. Generate the brief using verified information.
2. Do not invent deadlines, budgets or deliverables.
3. Keep unresolved contradictions visible.
4. Clearly identify information awaiting confirmation.
5. Allow users to edit the generated brief.
6. Do not mark unapproved information as agreed.


### Endpoint 5: PUT /approve-brief

**Purpose:** Allow both the client and freelancer to review and approve the generated project brief.

**Input:**
- brief_id: Unique project brief ID.
- reviewer_role: client or freelancer.
- reviewer_name: Name of the reviewer.
- decision: approved or changes_requested.
- comments: Optional feedback.

**Output:**
- brief_id: Project brief ID.
- client_status: pending, approved or changes_requested.
- freelancer_status: pending, approved or changes_requested.
- overall_status: pending, partially_approved or fully_approved.
- comments: Review feedback.

**Validation rules:**
1. Both parties must review the brief independently.
2. One party's approval must not automatically approve the other party's review.
3. Changes requested must be recorded.
4. The brief is fully approved only when both parties approve it.
5. Any updated brief must be reviewed again.
6. Never represent a pending brief as mutually approved.


### Endpoint 6: GET /change-history

**Purpose:** Retrieve the history of changes made to a project brief.

**Input:**
- brief_id: Unique project brief ID.

**Output:**
- brief_id: Project brief ID.
- changes: List of recorded changes.

**Each change should contain:**
- change_id: Unique change ID.
- changed_by: Client, freelancer or system.
- field_changed: Name of the updated field.
- previous_value: Previous content.
- new_value: Updated content.
- timestamp: Date and time of change.
- reason: Explanation for the change.

**Validation rules:**
1. Record every important modification.
2. Preserve the previous and updated values.
3. Identify who made the change.
4. Do not overwrite previous history.
5. Record approval status changes.
6. Keep the change history associated with the correct project brief.

