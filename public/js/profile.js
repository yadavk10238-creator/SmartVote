// ===================================
// SmartVote Profile Page
// ===================================

// Get User Data From Local Storage
const user = JSON.parse(localStorage.getItem("user"));

// ===================================
// Check Login
// ===================================

if (!user) {

    alert("Please Login First");

    window.location.href = "/login";

}

// ===================================
// Load Profile From Database
// ===================================

loadProfile();

async function loadProfile() {

    try {

        const response = await fetch(`/api/profile/${user.id}`);

        const data = await response.json();

        if (data.success) {

            document.getElementById("fullname").value = data.user.fullname;

            document.getElementById("email").value = data.user.email;

            document.getElementById("mobile").value = data.user.mobile;

        }

    } catch (error) {

        console.log("Profile Loading Error:", error);

    }

}

// ===================================
// Update Profile
// ===================================

async function updateProfile() {

    const fullname = document.getElementById("fullname").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const result = document.getElementById("profileResult");

    if (fullname === "" || mobile === "") {

        result.innerHTML = "⚠ Please fill all fields.";

        result.style.color = "red";

        return;

    }

    try {

        const response = await fetch(`/api/profile/${user.id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                fullname,
                mobile

            })

        });

        const data = await response.json();

        if (data.success) {

            user.fullname = fullname;
            user.mobile = mobile;

            localStorage.setItem("user", JSON.stringify(user));

            result.innerHTML = "✅ Profile Updated Successfully";

            result.style.color = "green";

        }

        else {

            result.innerHTML = data.message;

            result.style.color = "red";

        }

    }

    catch (error) {

        console.log(error);

        result.innerHTML = "❌ Server Error";

        result.style.color = "red";

    }

}