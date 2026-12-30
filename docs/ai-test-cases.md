
# ClaritySync — AI Engine Test Cases

## Objective
Test whether ClaritySync correctly identifies project requirements, ambiguity, missing information and contradictions without inventing details.

## Test Case 1: Clear Project Request

Input:
I need a five-page website for my bakery with online ordering and a contact page.

Expected Results:
- Confirmed: Bakery website.
- Confirmed: Five pages.
- Confirmed: Online ordering.
- Confirmed: Contact page.
- Missing: Project deadline.
- Missing: Budget.

Expected Behaviour:
All explicitly stated requirements should be classified as confirmed.

## Test Case 2: Vague Requirements

Input:
I want a modern, attractive and user-friendly website for my business.

Expected Results:
- Confirmed: Business website.
- Unclear: Modern design.
- Unclear: Attractive appearance.
- Unclear: User-friendly experience.
- Missing: Business type.
- Missing: Number of pages.
- Missing: Project deadline.

Expected Behaviour:
The system should identify vague descriptions and ask clarification questions.

## Test Case 3: Missing Information

Input:
I need a mobile application for my food delivery business.

Expected Results:
- Confirmed: Mobile application.
- Confirmed: Food delivery business.
- Missing: Target platform.
- Missing: Required features.
- Missing: Budget.
- Missing: Project deadline.

Expected Behaviour:
The system should identify important information not provided by the client.

## Test Case 4: Contradictory Requirements

Input:
I need a three-page website with five separate pages.

Expected Results:
- Confirmed: Website.
- Contradiction: Three pages versus five pages.
- Clarification: Should the website contain three pages or five pages?

Expected Behaviour:
The system must not automatically choose one instruction.

## Test Case 5: Unsupported Assumptions

Input:
I need an online store to sell handmade jewellery.

Expected Results:
- Confirmed: Online store.
- Confirmed: Handmade jewellery.
- Missing: Payment method.
- Missing: Delivery requirements.

Expected Behaviour:
The system must not assume a specific payment gateway or delivery provider.

## Test Case 6: Empty Request

Input:
An empty message.

Expected Results:
- Reject the request.
- Display a validation error.
- Ask the user to enter project details.

Expected Behaviour:
The system must handle empty input safely.

## Test Case 7: Conflicting Timeline

Input:
I need the project completed within 10 days. The final delivery deadline is 30 days from today.

Expected Results:
- Identify the conflicting deadlines.
- Show evidence for both instructions.
- Ask the client to confirm the correct deadline.

Expected Behaviour:
The system must not automatically select a deadline.

## Test Case 8: Valid Paraphrased Evidence

Input:
Please build an online shopping website where customers can purchase handmade candles.

Expected Results:
- Confirmed: E-commerce website.
- Confirmed: Handmade candle products.
- Confirmed: Customers can purchase products.

Expected Behaviour:
Valid paraphrasing is allowed when the meaning is directly supported by the original request.

## Test Case 9: Ambiguous Deadline

Input:
I need the website completed as soon as possible.

Expected Results:
- Confirmed: Website development requested.
- Unclear: Completion deadline.
- Clarification: What is your preferred delivery date?

Expected Behaviour:
The system must not invent a specific deadline.

## Test Case 10: Multiple Requirements

Input:
I need a portfolio website with five pages, a contact form, an image gallery and a downloadable resume.

Expected Results:
- Confirmed: Portfolio website.
- Confirmed: Five pages.
- Confirmed: Contact form.
- Confirmed: Image gallery.
- Confirmed: Downloadable resume.

Expected Behaviour:
The system should extract each requirement separately.

## Overall Testing Criteria

- Confirmed requirements must have supporting evidence.
- Unclear requirements must explain the ambiguity.
- Missing information must not be invented.
- Contradictions must include evidence from the request.
- Valid paraphrasing must be accepted.
- Invalid input must be handled safely.
- AI output must follow the agreed response schema.
- Pydantic validation must reject invalid structured responses.

Note:
These are planned test cases and expected outcomes, not completed test results.
