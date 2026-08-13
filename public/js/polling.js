// ===================================
// Polling Booth Finder
// ===================================

function findBooth() {

    const state = document.getElementById("state").value;
    const city = document.getElementById("city").value;
    const result = document.getElementById("boothResult");

    if (state === "" || city === "") {

        result.innerHTML = "⚠ Please select State and City.";
        result.style.color = "red";
        return;

    }

    result.innerHTML =
        "<h3>📍 Polling Booth Found</h3>" +
        "<p><b>State:</b> " + state + "</p>" +
        "<p><b>City:</b> " + city + "</p>" +
        "<p><b>Polling Booth:</b> Government Primary School, Ward No. 12</p>";

    result.style.color = "green";

}