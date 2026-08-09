document.addEventListener("DOMContentLoaded", () => {

    const feedbackData =
        sessionStorage.getItem("interviewFeedback");

    const candidateData =
        sessionStorage.getItem("interviewCandidate");

    if (!feedbackData) {
        document.body.innerHTML = `
            <h2>Feedback not available.</h2>
        `;
        return;
    }

    const feedback =
        JSON.parse(feedbackData);

    const candidate =
        candidateData
            ? JSON.parse(candidateData)
            : null;

    // Candidate name
    if (candidate && candidate.member) {
        document.getElementById("candidate-name")
            .textContent =
            candidate.member.name;
    }

    // Summary
    document.getElementById("summary")
        .textContent =
        feedback.summary || "No summary available.";

    // Strengths
    renderList(
        "strengths",
        feedback.strengths
    );

    // Gaps
    renderList(
        "gaps",
        feedback.gaps
    );

    // Next steps
    renderList(
        "next",
        feedback.next
    );
});


function renderList(elementId, items) {

    const container =
        document.getElementById(elementId);

    container.innerHTML = "";

    if (!items || items.length === 0) {
        container.innerHTML =
            "<li>No specific points available.</li>";
        return;
    }

    items.forEach(item => {

        const li =
            document.createElement("li");

        li.textContent = item;

        container.appendChild(li);
    });
}