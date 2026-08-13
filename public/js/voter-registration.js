// ===================================
// SmartVote Voter Registration
// ===================================

async function registerVoter() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const voter_id = document.getElementById("voter_id").value.trim();

    const result = document.getElementById("voterResult");

    // ================================
    // Validation
    // ================================

    if (name === "" || email === "" || mobile === "") {

        result.innerHTML = "⚠ Please fill Name, Email and Mobile.";
        result.style.color = "red";

        return;
    }

    try {

        // ================================
        // Send Data To Server
        // ================================

        const response = await fetch("/api/voters", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name: name,
                email: email,
                mobile: mobile,
                voter_id: voter_id

            })

        });

        const data = await response.json();

        // ================================
        // Success
        // ================================

        if (data.success) {

            result.innerHTML = `
                <h3>✅ Registration Successful!</h3>

                <p>
                    You have been registered successfully.
                </p>

                <p>
                    <b>Registration ID:</b>
                    ${data.voterId}
                </p>
            `;

            result.style.color = "green";

            // Clear form

            document.getElementById("name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("mobile").value = "";
            document.getElementById("voter_id").value = "";

        } else {

            result.innerHTML =
                "❌ " + data.message;

            result.style.color = "red";

        }

    } catch (error) {

        console.log("❌ Voter Registration Error:", error);

        result.innerHTML =
            "❌ Server Error. Please try again.";

        result.style.color = "red";

    }

}