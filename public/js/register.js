async function registerUser() {

    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const mobile = document.getElementById("mobile").value;

    if (!fullname || !email || !password || !mobile) {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch("/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                fullname,
                email,
                password,
                mobile
            })

        });

        const data = await response.json();

        if (data.success) {

            alert("Registration Successful");

            window.location.href = "/login";

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.log(error);

        alert("Server Error");

    }

}