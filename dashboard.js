const CANDIDATES_URL =
    "https://www.abtalks.in/hackathon/candidates.json";

const CURRICULUM_URL =
    "https://www.abtalks.in/hackathon/curriculum.json";


// -----------------------------
// FETCH JSON
// -----------------------------

async function fetchJSON(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to load " + url);
    }

    return await response.json();
}


// -----------------------------
// GET CANDIDATE ID FROM URL
// -----------------------------

function getCandidateId() {

    const params =
        new URLSearchParams(window.location.search);

    return params.get("candidateId");
}


// -----------------------------
// ESCAPE HTML
// -----------------------------

function escapeHTML(value) {

    if (value === null || value === undefined) {
        return "";
    }

    const div = document.createElement("div");

    div.textContent = String(value);

    return div.innerHTML;
}


// -----------------------------
// ERROR SCREEN
// -----------------------------

function showError(title, message) {

    const loading =
        document.getElementById("loading-state");

    const dashboard =
        document.getElementById("dashboard-content");

    const error =
        document.getElementById("error-state");

    if (loading) {
        loading.classList.add("hidden");
    }

    if (dashboard) {
        dashboard.classList.add("hidden");
    }

    document.getElementById("error-title").textContent =
        title;

    document.getElementById("error-message").textContent =
        message;

    error.classList.remove("hidden");
}


// -----------------------------
// MISSION STATUS
// -----------------------------

function getMissionStatus(mission) {

    if (mission.passed === true) {

        return {
            text: "✓ Completed",
            className: "completed"
        };
    }

    if (mission.skipped === true) {

        return {
            text: "— Skipped",
            className: "skipped"
        };
    }

    return {
        text: "○ Needs Practice",
        className: "practice"
    };
}


// -----------------------------
// PROFILE
// -----------------------------

function renderProfile(candidate) {

    const member = candidate.member;

    document.getElementById("candidate-name").textContent =
        member.name;

    document.getElementById("header-name").textContent =
        member.name;

    document.getElementById("header-id").textContent =
        member.id;

    document.getElementById("avatar").textContent =
        member.name.charAt(0).toUpperCase();

    document.getElementById("profile-name").textContent =
        member.name;

    document.getElementById("profile-id").textContent =
        member.id;

    document.getElementById("profile-role").textContent =
        member.jobRole || "Not available";

    document.getElementById("profile-experience").textContent =
        member.yearsExperience !== undefined
            ? member.yearsExperience + " years"
            : "Not available";

    document.getElementById("profile-education").textContent =
        member.education || "Not available";

    const statusElement =
        document.getElementById("candidate-status");

    if (statusElement) {

        statusElement.textContent =
            member.status === "COMPLETED"
                ? "● COHORT COMPLETED"
                : "● " + (member.status || "ACTIVE");
    }
}


// -----------------------------
// COHORT PROGRESS
// -----------------------------

function renderProgress(candidate) {

    const missions =
        Array.isArray(candidate.missions)
            ? candidate.missions
            : [];

    const total =
        missions.length;

    const completed =
        missions.filter(
            mission => mission.passed === true
        ).length;

    const skipped =
        missions.filter(
            mission => mission.skipped === true
        ).length;

    const practice =
        missions.filter(
            mission =>
                mission.passed !== true &&
                mission.skipped !== true
        ).length;

    const percentage =
        total > 0
            ? Math.round((completed / total) * 100)
            : 0;


    document.getElementById("completed-count").textContent =
        completed;

    document.getElementById("passed-count").textContent =
        completed;

    document.getElementById("skipped-count").textContent =
        skipped;

    document.getElementById("practice-count").textContent =
        practice;

    document.getElementById("mission-summary").textContent =
        completed + " / " + total + " missions";

    document.getElementById("progress-percent").textContent =
        percentage + "%";

    document.getElementById("mission-count").textContent =
        total + " missions";


    const circle =
        document.getElementById("progress-circle");

    if (circle) {

        const degrees =
            percentage * 3.6;

        circle.style.background = `
            conic-gradient(
                var(--accent) ${degrees}deg,
                rgba(255,255,255,0.06) ${degrees}deg
            )
        `;
    }
}


// -----------------------------
// LEARNING JOURNEY
// -----------------------------

function renderLearningJourney(candidate) {

    const container =
        document.getElementById("learning-journey");

    container.innerHTML = "";

    const missions =
        Array.isArray(candidate.missions)
            ? [...candidate.missions]
            : [];


    missions.sort(
        (a, b) => Number(a.day) - Number(b.day)
    );


    missions.forEach(mission => {

        const status =
            getMissionStatus(mission);


        let attemptsText =
            "No attempt data";

        if (mission.attempts !== undefined) {

            attemptsText =
                mission.attempts +
                " attempt" +
                (mission.attempts === 1 ? "" : "s");
        }


        container.innerHTML += `

            <article class="mission">

                <div class="mission-top">

                    <span class="day">
                        DAY ${escapeHTML(mission.day)}
                    </span>

                    <span class="status ${status.className}">
                        ${status.text}
                    </span>

                </div>


                <h3>
                    ${escapeHTML(mission.title)}
                </h3>


                <div class="mission-meta">

                    <span>
                        ${escapeHTML(attemptsText)}
                    </span>

                    <span>
                        ${
                            mission.skipped === true
                                ? "Skipped"
                                : mission.passed === true
                                    ? "Passed"
                                    : "Review"
                        }
                    </span>

                </div>

            </article>

        `;
    });
}


// -----------------------------
// LEARNING SIGNALS
// -----------------------------

function renderSignals(candidate) {

    const container =
        document.getElementById("learning-signals");

    const signals =
        candidate.signals || {};


    container.innerHTML = `

        <div class="signal-box">

            <strong>
                Commitment
            </strong>

            <p>
                ${escapeHTML(signals.commitDays ?? "—")}
                cohort days with learning activity.
            </p>

        </div>


        <div class="signal-box">

            <strong>
                Missions Completed
            </strong>

            <p>
                ${escapeHTML(signals.missionsCompleted ?? "—")}
                missions completed across the cohort.
            </p>

        </div>


        <div class="signal-box">

            <strong>
                First-Try Performance
            </strong>

            <p>
                ${escapeHTML(signals.missionsFirstTry ?? "—")}
                missions completed successfully
                on the first attempt.
            </p>

        </div>

    `;
}


// -----------------------------
// NEEDS ATTENTION
// -----------------------------

function renderNeedsAttention(candidate) {

    const container =
        document.getElementById("needs-attention");


    const missions =
        [...candidate.missions]
            .filter(mission =>

                mission.skipped === true ||

                mission.passed === false ||

                (
                    mission.attempts !== undefined &&
                    mission.attempts >= 4
                )

            )
            .sort(
                (a, b) =>
                    Number(a.day) - Number(b.day)
            );


    if (missions.length === 0) {

        container.innerHTML = `

            <div class="signal-box">

                <strong>
                    Looking strong 🎯
                </strong>

                <p>
                    No major weak signals were detected
                    in the available mission data.
                </p>

            </div>

        `;

        return;
    }


    container.innerHTML = "";


    missions.forEach(mission => {

        let reason =
            "Needs review";


        if (mission.skipped === true) {

            reason = "Skipped";

        } else if (mission.passed === false) {

            reason = "Not passed";

        } else if (
            mission.attempts !== undefined &&
            mission.attempts >= 4
        ) {

            reason =
                mission.attempts +
                " attempts";
        }


        container.innerHTML += `

            <div class="attention-item">

                <strong>

                    Day ${escapeHTML(mission.day)}
                    ·
                    ${escapeHTML(mission.title)}

                </strong>

                <span>
                    ${escapeHTML(reason)}
                </span>

            </div>

        `;
    });
}


// -----------------------------
// CURRICULUM
// -----------------------------

function renderCurriculum(candidate, curriculum) {

    const container =
        document.getElementById("curriculum-overview");

    container.innerHTML = "";


    if (!Array.isArray(curriculum.days)) {

        throw new Error(
            "curriculum.json does not contain a valid days array."
        );
    }


    const missionMap =
        new Map();


    candidate.missions.forEach(mission => {

        missionMap.set(
            Number(mission.day),
            mission
        );

    });


    curriculum.days.forEach(day => {

        const mission =
            missionMap.get(
                Number(day.day)
            );


        let statusText =
            "Not Attempted";

        let statusClass =
            "not-attempted";


        if (mission) {

            const status =
                getMissionStatus(mission);

            statusText =
                status.text;

            statusClass =
                status.className;
        }


        container.innerHTML += `

            <article
                class="curriculum-day ${statusClass}"
            >

                <div class="day-number">
                    DAY ${escapeHTML(day.day)}
                </div>


                <h3>
                    ${escapeHTML(day.title)}
                </h3>


                <div class="day-status">
                    ${statusText}
                </div>

            </article>

        `;
    });
}


// -----------------------------
// INTERVIEW BUTTON
// -----------------------------

function setupInterviewButton(candidateId) {

    const button =
        document.getElementById("interview-btn");


    if (!button) {
        return;
    }


    button.href =
        "interview.html?candidateId=" +
        encodeURIComponent(candidateId);
}


// -----------------------------
// MAIN INITIALIZATION
// -----------------------------

async function initializeDashboard() {

    const candidateId =
        getCandidateId();


    // No candidate ID
    if (!candidateId) {

        showError(
            "Candidate ID is missing",
            "Please return to the landing page and enter your Candidate ID."
        );

        return;
    }


    try {

        // Load both JSON files
        const [
            candidateData,
            curriculum
        ] = await Promise.all([

            fetchJSON(CANDIDATES_URL),

            fetchJSON(CURRICULUM_URL)

        ]);


        // Check candidates structure
        if (
            !candidateData ||
            !Array.isArray(candidateData.candidates)
        ) {

            throw new Error(
                "Invalid candidates.json structure."
            );
        }


        // Find candidate
        const candidate =
            candidateData.candidates.find(

                item =>
                    item.member &&
                    item.member.id === candidateId

            );


        // Candidate doesn't exist
        if (!candidate) {

            showError(
                "Candidate not found",
                "No candidate with ID \"" +
                candidateId +
                "\" was found. Please check your Candidate ID."
            );

            return;
        }


        // Render dashboard
        renderProfile(candidate);

        renderProgress(candidate);

        renderLearningJourney(candidate);

        renderSignals(candidate);

        renderNeedsAttention(candidate);

        renderCurriculum(
            candidate,
            curriculum
        );

        setupInterviewButton(
            candidate.member.id
        );


        // Hide loading
        document
            .getElementById("loading-state")
            .classList.add("hidden");


        // Show dashboard
        document
            .getElementById("dashboard-content")
            .classList.remove("hidden");


    } catch (error) {

        console.error(
            "Dashboard error:",
            error
        );


        showError(
            "Unable to load dashboard",
            error.message ||
            "Something went wrong while loading your data."
        );
    }
}


// -----------------------------
// START
// -----------------------------

initializeDashboard();