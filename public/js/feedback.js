// ===================================
// Feedback System
// ===================================

async function submitFeedback() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const rating = document.getElementById("rating").value;
    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("feedbackResult");

    // Validation
    if (name === "" || email === "" || rating === "" || message === "") {

        result.innerHTML = "⚠ Please fill all fields.";
        result.style.color = "red";
        return;

    }

    try {

        const response = await fetch("/api/feedback", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                rating: rating,
                message: message
            })

        });

        const data = await response.json();

        if (data.success) {

            result.innerHTML = `
                <h3>✅ Thank You!</h3>
                <p>Your feedback has been submitted successfully.</p>
                <p><b>Name:</b> ${name}</p>
                <p><b>Rating:</b> ${rating}</p>
            `;

            result.style.color = "green";

            document.getElementById("name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("rating").value = "";
            document.getElementById("message").value = "";

        } else {

            result.innerHTML = "❌ Failed to submit feedback.";
            result.style.color = "red";

        }

    } catch (error) {

        console.error(error);

        result.innerHTML = "❌ Server error. Please try again.";
        result.style.color = "red";

    }

}