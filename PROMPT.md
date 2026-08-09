# AI Interview Agent — AI Usage & Prompt Log

## 1. Purpose

This document records the major prompts and AI-assisted development steps used while building the **AI Technical Interview Agent** for the 31-day AI Cohort Hackathon.

AI was primarily used for:

* System and architecture design
* Candidate-data-driven personalization
* Adaptive interview logic
* Question-generation design
* Answer evaluation design
* Curriculum coverage logic
* Frontend page development
* JSON schema inspection and debugging
* API integration planning
* Error handling and prototype refinement

The final implementation was reviewed and adapted to the actual project files and technical specification rather than blindly using generated output.

---

# 2. Initial System Design Prompt

### Objective

The first major prompt was used to define the complete concept and architecture of the AI Technical Interview Agent.

### Key Requirements Given to the AI

> Build a complete working prototype of an AI Technical Interview Agent for a 31-day AI Cohort hackathon.

The AI was instructed to first inspect:

1. `curriculum.json`
2. `candidates.json`
3. `technical-spec.md`

The provided files were explicitly treated as the source of truth.

The system was required to:

* Understand each candidate's completed curriculum journey.
* Consider completed, skipped, and attempted topics.
* Personalize questions according to the candidate's learning history.
* Maintain context throughout the interview.
* Generate adaptive follow-up questions.
* Adjust difficulty according to candidate responses.
* Avoid repeating questions.
* Cover at least 8 questions.
* Cover at least 4 different curriculum days.
* Generate structured final feedback.

### Intended Agent Flow

```text
Candidate Data
      ↓
Candidate Understanding
      ↓
Interview Planning
      ↓
Question Generation
      ↓
Candidate Answer
      ↓
Answer Evaluation
      ↓
Adaptive Decision
      ↓
Follow-up Question
      ↓
Repeated Interview Loop
      ↓
Final Evaluation
      ↓
Personalized Feedback
```

The prompt explicitly emphasized that the project should behave as an **AI agent**, rather than a simple chatbot.

---

# 3. Personalization Prompt

A major part of the design focused on making the interview dependent on the candidate's actual learning journey.

The AI was instructed to analyze:

* Candidate profile
* Completed missions
* Attempt history
* Skipped topics
* Learning signals
* Curriculum information
* Previous interview answers

The interviewer should not simply select generic questions from the entire curriculum.

### Example Design Instruction

If a candidate demonstrated strong understanding of RAG and vector databases, the interviewer should be able to move toward deeper application and architecture questions.

If a candidate struggled with a topic, the interviewer should first test the fundamentals and then probe the candidate's understanding.

If a topic was skipped, it should not become a major interview focus unless required by the specification.

This was intended to make the interview **candidate-specific instead of questionnaire-based**.

---

# 4. Adaptive Questioning Prompt

The question-generation component was designed around the candidate's previous responses.

The AI was instructed that every new question should consider:

* Candidate profile
* Relevant curriculum
* Previous questions
* Previous answers
* Previous evaluations
* Topics already covered
* Curriculum days already covered
* Current difficulty
* Remaining interview requirements

### Important Instructions

The interviewer should:

1. Ask one question at a time.
2. Avoid repeating previous questions.
3. Use previous answers to generate follow-ups.
4. Prefer reasoning and application over simple definitions.
5. Adapt difficulty.
6. Maintain conversational continuity.
7. Remain relevant to the candidate's curriculum.
8. Ensure minimum curriculum coverage.

### Intended Behavior

```text
Strong Answer
      ↓
Increase Difficulty
      ↓
Application / Architecture / Trade-offs

Partial Answer
      ↓
Clarification
      ↓
Deeper Conceptual Probe

Weak Answer
      ↓
Simpler Fundamental Question
      ↓
Identify Misconception
```

This became one of the core agent behaviors.

---

# 5. Interview State & Context Prompt

The AI was instructed to maintain structured interview state on the backend.

The conceptual state included information such as:

```json
{
  "candidate_id": "...",
  "current_question": 5,
  "questions": [],
  "answers": [],
  "covered_days": [],
  "covered_topics": [],
  "evaluations": [],
  "difficulty": "medium"
}
```

The purpose was to ensure that the next question was generated from the **entire relevant conversation context**, rather than only the candidate's latest answer.

The frontend was explicitly prevented from being responsible for interview intelligence.

---

# 6. Answer Evaluation Prompt

A dedicated evaluator component was planned to evaluate every candidate answer.

The evaluation was designed to consider:

* Technical correctness
* Conceptual understanding
* Depth
* Reasoning
* Practical understanding
* Communication clarity
* Missing concepts
* Misconceptions

A structured internal evaluation format was proposed:

```json
{
  "score": 7,
  "correctness": 8,
  "depth": 6,
  "reasoning": 7,
  "communication": 8,
  "strengths": [],
  "weaknesses": [],
  "missing_concepts": [],
  "misconceptions": []
}
```

The evaluation was intended to drive the next-question decision rather than simply being displayed to the candidate.

---

# 7. Curriculum Coverage Prompt

The interview was required to satisfy two minimum conditions:

* At least **8 questions**
* At least **4 different curriculum days**

The AI was instructed to track curriculum coverage explicitly.

Example:

```json
{
  "question_number": 6,
  "covered_days": [3, 7, 14, 21],
  "covered_topics": [
    "topic A",
    "topic B"
  ]
}
```

The system should not finish the interview before both requirements were satisfied.

At the same time, the interviewer should avoid randomly changing topics just to satisfy the requirement. Topic transitions should remain relevant to the candidate's learning journey.

---

# 8. Final Feedback Prompt

The final evaluation was designed to use the **complete interview**, rather than only the candidate's last answer.

The AI was instructed to consider:

* Candidate profile
* Curriculum journey
* All questions
* All answers
* All evaluations
* Strengths
* Weaknesses
* Misconceptions
* Topics mastered
* Topics requiring improvement
* Reasoning quality
* Communication
* Candidate progression

The proposed structured feedback format was:

```json
{
  "overall_score": 78,
  "technical_understanding": 80,
  "reasoning": 76,
  "communication": 82,
  "strengths": [],
  "areas_for_improvement": [],
  "topics_mastered": [],
  "topics_to_review": [],
  "summary": "",
  "recommended_next_steps": []
}
```

The feedback was required to be specific, actionable, and connected to the candidate's actual interview performance.

---

# 9. Frontend Development — Candidate Selection

The project was then developed incrementally instead of attempting to build everything at once.

The first frontend prompt focused only on the candidate-selection page.

### Requirements

* Create `candidate.html`.
* Load candidates from the real `candidates.json`.
* Do not hardcode candidates.
* Inspect the actual JSON schema first.
* Display useful candidate information.
* Provide a **Start Interview** action.
* Preserve the selected candidate ID.
* Navigate to the next stage.
* Include loading and error states.
* Keep data loading separate from UI rendering.

The AI was explicitly instructed not to implement the interviewer or LLM at this stage.

This incremental approach was used to reduce integration errors.

---

# 10. Candidate Dashboard Prompt

The next development stage introduced a personalized candidate dashboard.

The dashboard was designed to communicate:

> "This system understands my learning journey."

The AI was instructed to load:

* `candidates.json`
* `curriculum.json`

and display information derived from the real data.

### Dashboard Components

* Candidate profile
* Cohort progress
* Completed missions
* Attempted topics
* Skipped topics
* Learning signals
* Learning journey
* Curriculum overview
* Start Interview CTA

Progress was required to be calculated dynamically from the actual candidate data rather than being hardcoded.

---

# 11. JSON Schema Debugging Prompt

During dashboard development, an important issue was discovered: the generated implementation had made incorrect assumptions about the JSON schema.

A corrective prompt was used to force the AI to inspect the actual files rather than assuming common field names.

The AI was explicitly told not to assume fields such as:

```text
candidate.id
candidate.name
candidate.jobRole
candidate.experience
mission.status
candidate.learningSignals
```

unless those fields actually existed.

The actual candidate structure was identified as containing information such as:

```text
member
missions
day
title
passed
attempts
skipped
signals
```

The dashboard was then instructed to use the real schema.

This debugging step was important because it prevented the frontend from being built around an invented data model.

---

# 12. Dashboard Rebuild / Reliable Candidate Flow

Because the prototype had limited hackathon time, the candidate flow was simplified.

The final intended flow became:

```text
Landing Page
      ↓
Candidate enters Candidate ID
      ↓
dashboard.html?candidateId=<ID>
      ↓
Load candidates.json
      ↓
Find matching candidate
      ↓
Personalized Dashboard
      ↓
Start Technical Interview
```

The dashboard was explicitly instructed to:

* Read `candidateId` from the URL.
* Handle missing candidate IDs.
* Handle invalid candidate IDs.
* Load the real candidate data.
* Preserve the candidate ID when moving to the interview.
* Avoid asking for the candidate ID again.

---

# 13. Landing Page Candidate-ID Prompt

The landing page was updated to accept a candidate ID before opening the dashboard.

The AI was instructed to add:

* Candidate ID input
* `Continue to Dashboard` button
* Empty-input validation
* URL encoding
* Candidate ID forwarding

The required parameter name was explicitly fixed as:

```text
candidateId
```

The intended flow was:

```javascript
const candidateId =
    document.getElementById('candidate-id').value.trim();

if (!candidateId) {
    // show validation message
}

window.location.href =
    `dashboard.html?candidateId=${encodeURIComponent(candidateId)}`;
```

This ensured that the dashboard and landing page used the same candidate-identification mechanism.

---

# 14. Technical Specification Integration

The official technical specification was then incorporated into the implementation.

The required backend endpoint was:

```text
POST /api/interview
```

The specification defined a session-based conversational API.

### Start Interview

```json
{
  "sessionId": "abc-123",
  "candidate": {}
}
```

Expected response:

```json
{
  "reply": "Welcome. Let's begin your interview.",
  "done": false
}
```

### Continue Interview

```json
{
  "sessionId": "abc-123",
  "message": "Candidate response..."
}
```

Expected response:

```json
{
  "reply": "...",
  "done": false
}
```

### End Interview

```json
{
  "reply": "Interview completed.",
  "done": true,
  "feedback": {
    "summary": "...",
    "strengths": [],
    "gaps": [],
    "next": []
  }
}
```

The technical specification was treated as the authoritative API contract.

---

# 15. Backend Prototype Prompt

A FastAPI-based backend prototype was also explored.

The initial implementation used:

```text
FastAPI
Pydantic
In-memory session storage
POST /api/interview
```

The conceptual session structure contained:

```text
candidate
questions
current_question
answers
started
```

This established the basic request → session → response lifecycle.

The initial version used simple predefined questions and rule-based feedback as a prototype foundation.

The intended next step was to replace those fixed components with:

```text
LLM Question Generation
+
LLM Answer Evaluation
+
Adaptive Interview State
+
LLM Final Feedback
```

This distinction was important because the initial backend was treated as a **working API skeleton**, not the final adaptive intelligence.

---

# 16. Security & Reliability Requirements

The AI was instructed to follow several implementation constraints:

### API Security

LLM API keys must never be placed in:

* HTML
* CSS
* frontend JavaScript
* client-side requests

LLM calls must remain server-side.

Environment variables were proposed for configuration:

```text
LLM_API_KEY=
LLM_MODEL=
```

### Error Handling

The system should handle:

* Invalid candidate IDs
* Missing candidate data
* Empty answers
* Missing interview sessions
* LLM failures
* API timeouts
* Malformed LLM JSON
* Invalid requests

The prototype should fail gracefully rather than exposing internal errors.

---

# 17. Mock Mode & Development

A mock mode was proposed so that the frontend could still be tested without an active LLM API key.

The mock mode was intended only for development/testing.

The real implementation was still expected to support actual LLM-powered:

* question generation
* answer evaluation
* adaptive decisions
* final feedback

---

# 18. Final AI Architecture

After combining the major design decisions, the intended system architecture became:

```text
                  ┌─────────────────────┐
                  │  Candidate Profile  │
                  └──────────┬──────────┘
                             │
                  ┌──────────▼──────────┐
                  │     Curriculum      │
                  └──────────┬──────────┘
                             │
                  ┌──────────▼──────────┐
                  │ Candidate Analysis  │
                  └──────────┬──────────┘
                             │
                  ┌──────────▼──────────┐
                  │  Interview Planner  │
                  └──────────┬──────────┘
                             │
                  ┌──────────▼──────────┐
                  │ Question Generation │
                  └──────────┬──────────┘
                             │
                             ▼
                     Candidate Answer
                             │
                  ┌──────────▼──────────┐
                  │  Answer Evaluator   │
                  └──────────┬──────────┘
                             │
                  ┌──────────▼──────────┐
                  │ Adaptive Decision   │
                  └──────────┬──────────┘
                             │
                             ▼
                    Next Question
                             │
                             └───────→ Repeat
                                         │
                                         ▼
                               Final Evaluation
                                         │
                                         ▼
                              Personalized Feedback
```

---

# 19. AI Agent Characteristics

The prompts consistently emphasized that the project should demonstrate more than a normal LLM chatbot.

The agent is designed around:

### 1. Context

Previous questions, answers, evaluations, and topics remain part of the interview state.

### 2. Personalization

Questions are influenced by the candidate's actual cohort journey.

### 3. Adaptation

Candidate performance influences the difficulty and direction of subsequent questions.

### 4. Planning

The interview must satisfy minimum question and curriculum coverage requirements.

### 5. Evaluation

Candidate answers are evaluated before deciding what should happen next.

### 6. Feedback

The final assessment is generated from the complete interview rather than a single response.

---

# 20. Development Philosophy

The project was developed incrementally because the hackathon prototype needed to remain reliable and demonstrable.

The major development progression was:

```text
Initial Product Concept
        ↓
System Architecture
        ↓
Candidate Selection
        ↓
Candidate Dashboard
        ↓
Real JSON Schema Integration
        ↓
Schema Debugging
        ↓
Candidate ID Flow
        ↓
Technical API Contract
        ↓
Backend Interview Skeleton
        ↓
Adaptive AI Interview Logic
        ↓
Final Feedback
```

The main priority throughout development was:

1. Correct data usage
2. Correct API contract
3. Working end-to-end flow
4. Candidate personalization
5. Adaptive questioning
6. Context retention
7. Curriculum coverage
8. Final actionable feedback
9. Clean and demonstrable UI

---

# 21. Key AI-Assisted Decisions

The most important decisions supported through AI-assisted development were:

* Using the provided JSON files as the source of truth.
* Separating candidate data loading from UI rendering.
* Maintaining interview state on the backend.
* Using candidate learning history to personalize questions.
* Evaluating answers before generating subsequent questions.
* Tracking curriculum coverage explicitly.
* Preserving the `sessionId` throughout the interview.
* Keeping LLM calls server-side.
* Using structured outputs for evaluation and feedback.
* Handling malformed or missing data gracefully.
* Building the prototype incrementally instead of implementing all features simultaneously.

---

# 22. Final Goal

The final system is intended to demonstrate the following agentic loop:

```text
UNDERSTAND THE CANDIDATE
          ↓
UNDERSTAND WHAT THEY LEARNED
          ↓
PLAN THE INTERVIEW
          ↓
ASK A RELEVANT QUESTION
          ↓
LISTEN TO THE ANSWER
          ↓
EVALUATE THE ANSWER
          ↓
ADAPT
          ↓
ASK THE NEXT QUESTION
          ↓
REPEAT
          ↓
ASSESS THE COMPLETE PERFORMANCE
          ↓
PROVIDE PERSONALIZED FEEDBACK
```

The goal is not to build a static list of interview questions, but a **context-aware AI technical interviewer that changes its behavior based on the candidate's learning journey and responses**.
