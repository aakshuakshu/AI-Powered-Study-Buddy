async function getExplanation() {
    const topic = document.getElementById("topic").value;
    const resultEl = document.getElementById("result");

    if (!topic) {
        resultEl.textContent = "Please enter a topic.";
        return;
    }

    resultEl.textContent = "Loading...";

    try {
        // Call backend API
        const response = await fetch(`/explain?topic=${encodeURIComponent(topic)}`);
        const data = await response.json();
        resultEl.textContent = data.explanation;
    } catch (err) {
        resultEl.textContent = "Error fetching explanation.";
    }
}
