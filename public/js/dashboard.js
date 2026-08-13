document.getElementById("logoutBtn").addEventListener("click", function () {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if(confirmLogout){
        alert("Logged Out Successfully");
        window.location.href="/login";
    }

});