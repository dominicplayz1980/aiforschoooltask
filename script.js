async function askAI() {
    const question = document.getElementById("question").value;
    const responseBox = document.getElementById("response");
    const loading = document.getElementById("loading");

    if (!question.trim()) {
        responseBox.innerText = "Please enter a question first.";
        responseBox.classList.add("visible");
        return;
    }

    loading.classList.add("active");
    responseBox.classList.remove("visible");

    try {
        // Replace YOUR_API_KEY with your own API key.
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer YOUR_API_KEY"
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: "You are a helpful study tutor. Explain concepts step by step and help the student learn."
                    },
                    {
                        role: "user",
                        content: question
                    }
                ]
            })
        });

        const data = await response.json();

        loading.classList.remove("active");

        if (data.error) {
            responseBox.innerText = `Error: ${data.error.message || "Unable to get a response. Make sure your API key is valid."}`;
        } else {
            responseBox.innerText = data.choices?.[0]?.message?.content || "Error: No response received.";
        }

        responseBox.classList.add("visible");
    } catch (error) {
        loading.classList.remove("active");
        responseBox.innerText = `Error: ${error.message}. Please try again.`;
        responseBox.classList.add("visible");
    }
}

// Allow Enter key to submit (Ctrl+Enter)
document.getElementById("question").addEventListener("keydown", function(event) {
    if (event.ctrlKey && event.key === "Enter") {
        askAI();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
