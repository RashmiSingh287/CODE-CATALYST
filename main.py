import os
from typing import Optional, Dict, Any, List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# =========================================================
# LOAD ENVIRONMENT
# =========================================================

load_dotenv()

# =========================================================
# FASTAPI APP
# =========================================================

app = FastAPI(
    title="AI Technical Interview Agent",
    description="AI Interview Agent for ABTalks Hackathon",
    version="1.0.0"
)

# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================================================
# INTERVIEW SESSIONS
# =========================================================

sessions: Dict[str, Dict[str, Any]] = {}

# =========================================================
# REQUEST MODEL
# =========================================================

class InterviewRequest(BaseModel):
    sessionId: str
    candidate: Optional[Dict[str, Any]] = None
    message: Optional[str] = None


# =========================================================
# FEEDBACK MODEL
# =========================================================

class Feedback(BaseModel):
    summary: str
    strengths: List[str]
    gaps: List[str]
    next: List[str]


# =========================================================
# RESPONSE MODEL
# =========================================================

class InterviewResponse(BaseModel):
    reply: str
    done: bool
    feedback: Optional[Feedback] = None


# =========================================================
# GENERATE QUESTIONS
# =========================================================

def generate_questions(candidate: Dict[str, Any]) -> List[str]:

    member = candidate.get("member", {})

    role = member.get(
        "jobRole",
        "Software Engineer"
    )

    name = member.get(
        "name",
        "Candidate"
    )

    # -----------------------------------------
    # ROLE-SPECIFIC QUESTIONS
    # -----------------------------------------

    if "Data Engineer" in role:

        return [
            f"Hi {name}. Let's begin. Tell me about your experience as a Data Engineer and one data-intensive project you are particularly proud of.",

            "You have completed the Embeddings Explained mission. Can you explain what embeddings are and how they can be useful in a modern AI application?",

            "You completed the Vector Databases Overview mission. What is a vector database, and how is it different from a traditional relational database?",

            "Suppose your retrieval system is returning irrelevant documents. How would you debug the retrieval pipeline and improve its accuracy?",

            "You worked on Retrieval & Matching Engine. Explain how you would design an end-to-end RAG pipeline for a production application.",

            "Your mission history shows experience with prompt engineering. What makes a prompt effective, and how would you improve a prompt that produces inconsistent answers?",

            "Imagine you are deploying an AI-powered data application to production. What would you monitor, and how would you handle failures or incorrect model responses?",

            "Looking at your cohort journey, which AI engineering concept would you like to strengthen further and why?"
        ]

    elif "AI Engineer" in role:

        return [
            f"Hi {name}. Let's begin. Tell me about your AI engineering experience and one AI project you are particularly proud of.",

            "You completed the Embeddings Explained mission. Explain embeddings in simple technical terms and describe where you would use them in an AI system.",

            "You completed Retrieval & Matching Engine. How would you design a RAG pipeline from document ingestion to final response generation?",

            "What is the role of a vector database in a RAG architecture? What factors would you consider when choosing one?",

            "You completed Prompt Engineering Fundamentals. What techniques would you use to make an LLM response more reliable and consistent?",

            "You have experience with Multi-Agent Orchestration. What is an AI agent, and when would you use multiple agents instead of one LLM workflow?",

            "Suppose an AI agent starts producing incorrect or unsafe actions in production. How would you design guardrails and monitoring around it?",

            "Looking at your cohort journey, what AI engineering area do you think you need to practice more?"
        ]

    elif "DevOps" in role:

        return [
            f"Hi {name}. Let's begin. Tell me about your DevOps experience and a production system you have worked with.",

            "You completed Docker & Kubernetes Deployment. Explain how you would deploy an AI application using containers and Kubernetes.",

            "What challenges are specific to deploying LLM or AI applications compared with traditional web applications?",

            "How would you design monitoring and logging for an AI application in production?",

            "Suppose an AI service suddenly becomes slow and expensive. How would you investigate the problem?",

            "What role do health checks, autoscaling and load balancing play in a production AI system?",

            "How would you design a deployment pipeline that allows an AI application to be updated safely without causing downtime?",

            "Which area of AI infrastructure would you like to strengthen further?"
        ]

    elif "Backend" in role:

        return [
            f"Hi {name}. Let's begin. Tell me about your backend engineering experience and one system you are particularly proud of.",

            "You completed Chatbot Backend & API Integration. How would you design a backend API for an AI chatbot?",

            "How would you manage conversation state when thousands of users are simultaneously interacting with an AI application?",

            "What is a vector database and how could a backend service use it for semantic search?",

            "Suppose an AI API is returning slow responses. What backend-level optimizations would you consider?",

            "How would you handle retries, timeouts and failures when your backend depends on an external LLM API?",

            "How would you design authentication, rate limiting and security for an AI API?",

            "Which backend or AI engineering concept from the cohort would you like to improve further?"
        ]

    else:

        # -----------------------------------------
        # GENERAL TECHNICAL QUESTIONS
        # -----------------------------------------

        return [
            f"Hi {name}. Let's begin. Tell me about your professional background and one project you are particularly proud of.",

            "You completed missions related to AI engineering. Can you explain one AI concept from the cohort that you understand particularly well?",

            "What are embeddings, and why are they useful in modern AI applications?",

            "What is a vector database, and how does it help an AI application retrieve relevant information?",

            "Explain Retrieval-Augmented Generation, or RAG. Why would we use RAG instead of relying only on an LLM's internal knowledge?",

            "What makes a prompt effective? Give an example of how you would improve a weak prompt.",

            "What is an AI agent, and how is an agent different from a simple LLM-powered application?",

            "Imagine you are deploying an AI application to production. What technical concerns would you consider before deployment?"
        ]


# =========================================================
# GENERATE FEEDBACK
# =========================================================

def generate_feedback(session: Dict[str, Any]) -> Feedback:

    answers = session["answers"]

    if len(answers) == 0:

        return Feedback(
            summary="The candidate did not provide interview responses.",
            strengths=[
                "Interview session was successfully initiated."
            ],
            gaps=[
                "No responses were available for evaluation."
            ],
            next=[
                "Complete the interview to receive meaningful feedback."
            ]
        )

    # -----------------------------------------
    # RESPONSE LENGTH ANALYSIS
    # -----------------------------------------

    total_length = sum(
        len(answer["message"].strip())
        for answer in answers
    )

    average_length = total_length / len(answers)

    strengths = []
    gaps = []

    if average_length >= 100:

        strengths.append(
            "Provided detailed explanations across the interview."
        )

    elif average_length >= 50:

        strengths.append(
            "Provided reasonably clear responses to the interview questions."
        )

    else:

        strengths.append(
            "Participated consistently throughout the interview."
        )

    # -----------------------------------------
    # SHORT ANSWERS
    # -----------------------------------------

    short_answers = sum(
        1
        for answer in answers
        if len(answer["message"].strip()) < 40
    )

    if short_answers >= 2:

        gaps.append(
            "Some responses were brief and would benefit from deeper technical explanation."
        )

    # -----------------------------------------
    # DETAILED ANSWERS
    # -----------------------------------------

    detailed_answers = sum(
        1
        for answer in answers
        if len(answer["message"].strip()) >= 100
    )

    if detailed_answers >= 2:

        strengths.append(
            "Demonstrated the ability to explain technical topics in detail."
        )

    if not gaps:

        gaps.append(
            "Strengthen answers by including concrete technical examples and implementation details."
        )

    # -----------------------------------------
    # FINAL FEEDBACK
    # -----------------------------------------

    return Feedback(
        summary=(
            f"The candidate completed the technical interview "
            f"with {len(answers)} recorded responses. "
            f"The responses indicate a willingness to explain "
            f"technical concepts and discuss practical scenarios."
        ),

        strengths=strengths,

        gaps=gaps,

        next=[
            "Use concrete examples from real projects when answering technical questions.",
            "Explain the reasoning behind technical decisions rather than only describing the solution.",
            "Practice structured answers using the situation, approach, implementation and outcome format."
        ]
    )


# =========================================================
# MAIN INTERVIEW ENDPOINT
# =========================================================

@app.post(
    "/api/interview",
    response_model=InterviewResponse
)
def interview(request: InterviewRequest):

    session_id = request.sessionId

    # =====================================================
    # START NEW INTERVIEW
    # =====================================================

    if session_id not in sessions:

        # Candidate is mandatory for first request

        if request.candidate is None:

            return InterviewResponse(
                reply="Candidate information is required to start the interview.",
                done=True
            )

        candidate = request.candidate

        member = candidate.get(
            "member",
            {}
        )

        candidate_name = member.get(
            "name",
            "Candidate"
        )

        candidate_role = member.get(
            "jobRole",
            "Software Engineer"
        )

        # Generate questions based on candidate

        questions = generate_questions(
            candidate
        )

        # Create session

        sessions[session_id] = {

            "candidate": candidate,

            "candidate_name": candidate_name,

            "candidate_role": candidate_role,

            "questions": questions,

            "current_question": 0,

            "answers": [],

            "started": True
        }

        # ---------------------------------------------
        # FIRST QUESTION
        # ---------------------------------------------

        first_question = questions[0]

        # IMPORTANT:
        # current_question represents the NEXT question
        # that will be asked.

        sessions[session_id]["current_question"] = 1

        return InterviewResponse(

            reply=first_question,

            done=False
        )

    # =====================================================
    # EXISTING SESSION
    # =====================================================

    session = sessions[session_id]

    # =====================================================
    # SAVE CANDIDATE ANSWER
    # =====================================================

    if request.message:

        answer_text = request.message.strip()

        if answer_text:

            # The answer belongs to the question
            # immediately before current_question.

            question_index = (
                session["current_question"] - 1
            )

            session["answers"].append({

                "question":
                    session["questions"][
                        question_index
                    ],

                "message":
                    answer_text
            })

    # =====================================================
    # CHECK COMPLETION
    # =====================================================

    if (
        session["current_question"]
        >= len(session["questions"])
    ):

        feedback = generate_feedback(
            session
        )

        return InterviewResponse(

            reply=(
                "Thank you. "
                "You have completed the interview."
            ),

            done=True,

            feedback=feedback
        )

    # =====================================================
    # NEXT QUESTION
    # =====================================================

    question_index = session["current_question"]

    question = session["questions"][
        question_index
    ]

    # Move pointer forward

    session["current_question"] += 1

    return InterviewResponse(

        reply=question,

        done=False
    )


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/api/health")
def health_check():

    gemini_key = os.getenv(
        "GEMINI_API_KEY",
        ""
    ).strip()

    return {

        "status": "healthy",

        "service":
            "AI Technical Interview Agent",

        "llm_provider":
            "Google Gemini",

        "gemini_api_key_configured":
            bool(gemini_key),

        "active_sessions":
            len(sessions)
    }


# =========================================================
# ROOT
# =========================================================

@app.get("/")
def root():

    return {

        "status": "running",

        "service":
            "AI Technical Interview Agent",

        "endpoint":
            "/api/interview"
    }