const CANDIDATES_URL =
    "https://www.abtalks.in/hackathon/candidates.json";

 const API_URL = "https://code-catalyst-7j3t.onrender.com/api/interview";

let candidate = null;
let sessionId = null;
let questionNumber = 1;


// ========================================
// GET CANDIDATE ID
// ========================================

function getCandidateId() {
    const params = new URLSearchParams(
        window.location.search
    );

    return params.get("candidateId");
}


// ========================================
// FETCH JSON
// ========================================

async function fetchJSON(url) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `Unable to load candidate data. Status: ${response.status}`
        );
    }

    return await response.json();
}


// ========================================
// SHOW ERROR
// ========================================

function showError(title, message) {

    const loading =
        document.getElementById("loading-state");

    const content =
        document.getElementById("interview-content");

    const errorState =
        document.getElementById("error-state");

    if (loading) {
        loading.classList.add("hidden");
    }

    if (content) {
        content.classList.add("hidden");
    }

    if (errorState) {

        errorState.classList.remove("hidden");

        document.getElementById(
            "error-title"
        ).textContent = title;

        document.getElementById(
            "error-message"
        ).textContent = message;
    }
}


// ========================================
// RENDER CANDIDATE
// ========================================

function renderCandidate(candidate) {

    const member = candidate.member;

    const nameElement =
        document.getElementById("candidate-name");

    const idElement =
        document.getElementById("candidate-id");

    const avatarElement =
        document.getElementById("candidate-avatar");

    if (nameElement) {
        nameElement.textContent = member.name;
    }

    if (idElement) {
        idElement.textContent = member.id;
    }

    if (avatarElement) {
        avatarElement.textContent =
            member.name.charAt(0).toUpperCase();
    }
}


// ========================================
// SHOW INTERVIEW CONTENT
// ========================================

function showInterviewContent() {

    document
        .getElementById("loading-state")
        .classList.add("hidden");

    document
        .getElementById("interview-content")
        .classList.remove("hidden");
}


// ========================================
// SHOW QUESTION
// ========================================

function showQuestion(text) {

    const questionElement =
        document.getElementById("question-text");

    if (questionElement) {
        questionElement.textContent = text;
    }

    const questionNumberElement =
        document.getElementById("question-number");

    if (questionNumberElement) {
        questionNumberElement.textContent =
            `Question ${questionNumber}`;
    }
}
// ========================================
// CALL INTERVIEW API
// ========================================

async function callInterviewAPI(payload) {

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)

    });

    if (!response.ok) {

        const errorText =
            await response.text();

        throw new Error(
            errorText ||
            `API request failed: ${response.status}`
        );
    }

    return await response.json();
}


// ========================================
// START INTERVIEW
// ========================================

async function startInterview() {

    try {

        const response =
            await callInterviewAPI({

                sessionId: sessionId,

                candidate: candidate

            });


        console.log(
            "Interview response:",
            response
        );


        if (!response.reply) {

            throw new Error(
                "Interview API did not return a question."
            );
        }


        showQuestion(response.reply);

        showInterviewContent();


    } catch (error) {

        console.error(
            "INTERVIEW API ERROR:",
            error
        );

        showError(
            "Unable to start interview",
            error.message ||
            "Could not connect to the interview agent."
        );
    }
}


// ========================================
// SUBMIT ANSWER
// ========================================

async function submitAnswer() {

    const answerElement =
        document.getElementById("answer");

    const submitButton =
        document.getElementById("submit-answer");


    if (!answerElement) {
        return;
    }


    const answer =
        answerElement.value.trim();


    if (!answer) {

        alert(
            "Please enter your answer first."
        );

        return;
    }


    try {

        submitButton.disabled = true;

        submitButton.textContent =
            "Evaluating...";


        const response =
            await callInterviewAPI({

                sessionId: sessionId,

                message: answer

            });


        console.log(
            "Interview response:",
            response
        );


        if (response.done === true) {

    // Save feedback temporarily
    sessionStorage.setItem(
        "interviewFeedback",
        JSON.stringify(response.feedback)
    );

    // Save candidate information
    sessionStorage.setItem(
        "interviewCandidate",
        JSON.stringify(candidate)
    );

    // Open feedback screen
    window.location.href =
        "feedback.html";

    return;
}


        questionNumber++;

        showQuestion(
            response.reply
        );


        answerElement.value = "";


        const characterCount =
            document.getElementById(
                "character-count"
            );

        if (characterCount) {

            characterCount.textContent =
                "0 characters";
        }


    } catch (error) {

        console.error(error);

        alert(
            "Unable to submit answer: " +
            error.message
        );

    } finally {

        if (submitButton.disabled) {

            submitButton.disabled = false;

            submitButton.textContent =
                "Submit Answer";
        }
    }
}


// ========================================
// CHARACTER COUNTER
// ========================================

function setupCharacterCounter() {

    const answer =
        document.getElementById("answer");

    const characterCount =
        document.getElementById(
            "character-count"
        );


    if (!answer || !characterCount) {
        return;
    }


    answer.addEventListener(
        "input",
        function () {

            characterCount.textContent =
                this.value.length +
                " characters";

        }
    );
}


// ========================================
// SUBMIT BUTTON
// ========================================

function setupSubmitButton() {

    const button =
        document.getElementById(
            "submit-answer"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        submitAnswer
    );
}


// ========================================
// INITIALIZE
// ========================================

async function initializeInterview() {

    const candidateId =
        getCandidateId();


    if (!candidateId) {

        showError(
            "Candidate ID is missing",
            "Please return to the landing page and enter your Candidate ID."
        );

        return;
    }


    try {

        console.log(
            "Candidate ID:",
            candidateId
        );


        // LOAD REAL CANDIDATES

        const data =
            await fetchJSON(
                CANDIDATES_URL
            );


        console.log(
            "Candidates loaded:",
            data
        );


        if (
            !data ||
            !Array.isArray(data.candidates)
        ) {

            throw new Error(
                "Invalid candidates.json structure."
            );
        }


        // FIND CANDIDATE

        candidate =
            data.candidates.find(
                item =>
                    item.member &&
                    item.member.id === candidateId
            );


        if (!candidate) {

            showError(
                "Candidate not found",
                `No candidate with ID "${candidateId}" exists.`
            );

            return;
        }


        console.log(
            "Candidate found:",
            candidate
        );


        // DISPLAY CANDIDATE

        renderCandidate(candidate);


        // CREATE SESSION

        sessionId =
            crypto.randomUUID();


        console.log(
            "Session ID:",
            sessionId
        );


        // CALL BACKEND

        await startInterview();


    } catch (error) {

        console.error(
            "INITIALIZATION ERROR:",
            error
        );

        showError(
            "Unable to start interview",
            error.message
        );
    }
}


// ========================================
// START
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        setupCharacterCounter();

        setupSubmitButton();

        initializeInterview();

    }
);
