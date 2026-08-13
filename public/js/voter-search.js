// ===================================
// SmartVote - Voter Search
// ===================================

async function searchVoter() {

    const voterId =
        document.getElementById("voterId").value.trim();

    const result =
        document.getElementById("searchResult");


    // ===================================
    // Check Voter ID
    // ===================================

    if (voterId === "") {

        result.innerHTML =
            "⚠ Please enter Voter ID.";

        result.style.color = "red";

        return;

    }


    try {

        // ===================================
        // Search Voter
        // ===================================

        const response =
            await fetch(
                `/api/voter-search/${encodeURIComponent(voterId)}`
            );

        const data =
            await response.json();


        // ===================================
        // Voter Found
        // ===================================

        if (data.success) {

            const voter = data.voter;

            result.innerHTML = `

                <div class="voter-result">

                    <h2>
                        ✅ Voter Found
                    </h2>

                    <p>
                        <b>Name:</b>
                        ${voter.name}
                    </p>

                    <p>
                        <b>Email:</b>
                        ${voter.email}
                    </p>

                    <p>
                        <b>Mobile:</b>
                        ${voter.mobile}
                    </p>

                    <p>
                        <b>Voter ID:</b>
                        ${voter.voter_id}
                    </p>

                    <p>
                        <b>Registration Date:</b>
                        ${voter.created_at}
                    </p>

                </div>

            `;

            result.style.color = "green";


        } else {

            // ===================================
            // Voter Not Found
            // ===================================

            result.innerHTML =
                "❌ " + data.message;

            result.style.color = "red";

        }


    } catch (error) {

        console.log(
            "❌ Voter Search Error:",
            error
        );

        result.innerHTML =
            "❌ Server error. Please try again.";

        result.style.color = "red";

    }

}