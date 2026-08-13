// ==========================================
// SMARTVOTE FINAL JAVASCRIPT
// ==========================================

// ===============================
// Voting Eligibility Checker
// ===============================

function checkEligibility() {

    let name = document.getElementById("name")?.value.trim();
    let age = document.getElementById("age")?.value.trim();
    let nation = document.getElementById("nation")?.value.trim();
    let result = document.getElementById("result");

    if (!result) return;

    if (name === "" || age === "" || nation === "") {
        result.innerHTML = "⚠ Please fill all fields.";
        result.style.color = "orange";
        return;
    }

    if (parseInt(age) >= 18) {

        result.innerHTML =
            "✅ Congratulations " +
            name +
            "! You are eligible to vote.";

        result.style.color = "green";

    } else {

        result.innerHTML =
            "❌ Sorry " +
            name +
            ". You are not eligible to vote.";

        result.style.color = "red";

    }

}

// ===============================
// Login Function
// ===============================

async function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Please enter Email and Password");
        return;
    }

    try {

        const response = await fetch("/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })

        });

        const data = await response.json();

        if (data.success) {

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("Login Successful");

            window.location.href = "/dashboard";

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);
        alert("Server Error");

    }

}

// ===============================
// Logout Function
// ===============================

function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged Out Successfully");

    window.location.href = "/login";

}

// ===============================
// Back To Top Button
// ===============================

let topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (topBtn) {

        if (
            document.body.scrollTop > 200 ||
            document.documentElement.scrollTop > 200
        ) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    }

};

function topFunction() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}