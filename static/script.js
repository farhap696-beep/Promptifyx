
let generatedPrompt = "";

async function generatePrompt() {

    const idea = document.getElementById("idea").value.trim();

    const category =
        document.getElementById("category").value;

    const output = document.getElementById("output");
    const status = document.getElementById("status");

    if (!idea) {
        alert("Please enter your idea!");
        return;
    }

    generatedPrompt = "";
    status.textContent = "";
    output.textContent = "Generating your prompt...";

    try {

        const response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                idea: idea,
                category: category
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        generatedPrompt = data.prompt;
        output.textContent = generatedPrompt;

    } catch (error) {
        output.textContent =
            "Unable to generate prompt. Please try again.";
    }
}


async function copyPrompt() {

    if (!generatedPrompt) {
        alert("Generate a prompt first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(generatedPrompt);

        document.getElementById("status").textContent =
            "Prompt copied successfully!";

    } catch (error) {
        alert("Please select and copy the prompt manually.");
    }
}
