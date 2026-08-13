// ===================================
// SmartVote Admin Dashboard
// ===================================

// ===================================
// Admin Email
// ===================================

const ADMIN_EMAIL = "karan@gmail.com";

// ===================================
// Admin Headers
// ===================================

function adminHeaders() {

    return {
        "Content-Type": "application/json",
        "x-admin-email": ADMIN_EMAIL
    };

}

// ===================================
// Load Dashboard Statistics
// ===================================

async function loadStats() {

    try {

        const response = await fetch(
            "/api/admin/stats",
            {
                headers: adminHeaders()
            }
        );

        const data =
            await response.json();

        if (!data.success) {

            console.log(
                "❌ Stats Error:",
                data.message
            );

            return;

        }

        const totalUsers =
            document.getElementById(
                "totalUsers"
            );

        const totalVoters =
            document.getElementById(
                "totalVoters"
            );

        const totalFeedback =
            document.getElementById(
                "totalFeedback"
            );

        if (totalUsers) {

            totalUsers.textContent =
                data.totalUsers;

        }

        if (totalVoters) {

            totalVoters.textContent =
                data.totalVoters;

        }

        if (totalFeedback) {

            totalFeedback.textContent =
                data.totalFeedback;

        }

    }

    catch (error) {

        console.log(
            "❌ Stats Loading Error:",
            error
        );

    }

}

// ===================================
// Load Users
// ===================================

async function loadUsers() {

    try {

        const response =
            await fetch(
                "/users",
                {
                    headers:
                        adminHeaders()
                }
            );

        const data =
            await response.json();

        if (!data.success) {

            console.log(
                "❌ Users Error:",
                data.message
            );

            return;

        }

        const table =
            document.getElementById(
                "userTable"
            );

        if (!table) return;

        table.innerHTML = "";

        data.users.forEach(
            (user) => {

                const row =
                    document.createElement(
                        "tr"
                    );

                row.innerHTML = `

                    <td>
                        ${user.id}
                    </td>

                    <td>
                        ${user.fullname}
                    </td>

                    <td>
                        ${user.email}
                    </td>

                    <td>
                        ${user.mobile || "-"}
                    </td>

                    <td>

                        <button
                            onclick="deleteUser(${user.id})"
                        >
                            Delete
                        </button>

                    </td>

                `;

                table.appendChild(row);

            }
        );

    }

    catch (error) {

        console.log(
            "❌ Users Loading Error:",
            error
        );

    }

}

// ===================================
// Delete User
// ===================================

async function deleteUser(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this user?"
        );

    if (!confirmDelete) {

        return;

    }

    try {

        const response =
            await fetch(
                `/users/${id}`,
                {
                    method: "DELETE",
                    headers:
                        adminHeaders()
                }
            );

        const data =
            await response.json();

        alert(
            data.message
        );

        if (data.success) {

            loadUsers();
            loadStats();

        }

    }

    catch (error) {

        console.log(
            "❌ Delete User Error:",
            error
        );

        alert(
            "Unable to delete user"
        );

    }

}

// ===================================
// Load Voters
// ===================================

async function loadVoters() {

    try {

        const response =
            await fetch(
                "/api/admin/voters",
                {
                    headers:
                        adminHeaders()
                }
            );

        const data =
            await response.json();

        if (!data.success) {

            console.log(
                "❌ Voters Error:",
                data.message
            );

            return;

        }

        const table =
            document.getElementById(
                "voterTable"
            );

        if (!table) return;

        table.innerHTML = "";

        data.voters.forEach(
            (voter) => {

                const row =
                    document.createElement(
                        "tr"
                    );

                row.innerHTML = `

                    <td>
                        ${voter.id}
                    </td>

                    <td>
                        ${voter.name}
                    </td>

                    <td>
                        ${voter.email}
                    </td>

                    <td>
                        ${voter.mobile}
                    </td>

                    <td>
                        ${voter.voter_id || "-"}
                    </td>

                    <td>
                        ${
                            voter.created_at
                            ? new Date(
                                voter.created_at
                            ).toLocaleDateString()
                            : "-"
                        }
                    </td>

                    <td>

                        <button
                            onclick="deleteVoter(${voter.id})"
                        >
                            Delete
                        </button>

                    </td>

                `;

                table.appendChild(row);

            }
        );

    }

    catch (error) {

        console.log(
            "❌ Voters Loading Error:",
            error
        );

    }

}

// ===================================
// Delete Voter
// ===================================

async function deleteVoter(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this voter?"
        );

    if (!confirmDelete) {

        return;

    }

    try {

        const response =
            await fetch(
                `/api/admin/voters/${id}`,
                {
                    method: "DELETE",
                    headers:
                        adminHeaders()
                }
            );

        const data =
            await response.json();

        alert(
            data.message
        );

        if (data.success) {

            loadVoters();
            loadStats();

        }

    }

    catch (error) {

        console.log(
            "❌ Delete Voter Error:",
            error
        );

        alert(
            "Unable to delete voter"
        );

    }

}

// ===================================
// Load Feedback
// ===================================

async function loadFeedback() {

    try {

        const response =
            await fetch(
                "/api/admin/feedback",
                {
                    headers:
                        adminHeaders()
                }
            );

        const data =
            await response.json();

        if (!data.success) {

            console.log(
                "❌ Feedback Error:",
                data.message
            );

            return;

        }

        const table =
            document.getElementById(
                "feedbackTable"
            );

        if (!table) return;

        table.innerHTML = "";

        data.feedback.forEach(
            (feedback) => {

                const row =
                    document.createElement(
                        "tr"
                    );

                row.innerHTML = `

                    <td>
                        ${feedback.id}
                    </td>

                    <td>
                        ${feedback.name}
                    </td>

                    <td>
                        ${feedback.email}
                    </td>

                    <td>
                        ${feedback.rating}
                    </td>

                    <td>
                        ${feedback.message}
                    </td>

                    <td>
                        ${
                            feedback.created_at
                            ? new Date(
                                feedback.created_at
                            ).toLocaleDateString()
                            : "-"
                        }
                    </td>

                    <td>

                        <button
                            onclick="deleteFeedback(${feedback.id})"
                        >
                            Delete
                        </button>

                    </td>

                `;

                table.appendChild(row);

            }
        );

    }

    catch (error) {

        console.log(
            "❌ Feedback Loading Error:",
            error
        );

    }

}

// ===================================
// Delete Feedback
// ===================================

async function deleteFeedback(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this feedback?"
        );

    if (!confirmDelete) {

        return;

    }

    try {

        const response =
            await fetch(
                `/api/admin/feedback/${id}`,
                {
                    method: "DELETE",
                    headers:
                        adminHeaders()
                }
            );

        const data =
            await response.json();

        alert(
            data.message
        );

        if (data.success) {

            loadFeedback();
            loadStats();

        }

    }

    catch (error) {

        console.log(
            "❌ Delete Feedback Error:",
            error
        );

        alert(
            "Unable to delete feedback"
        );

    }

}

// ===================================
// Dashboard Charts
// ===================================

async function loadCharts() {

    try {

        const response =
            await fetch(
                "/api/admin/stats",
                {
                    headers:
                        adminHeaders()
                }
            );

        const data =
            await response.json();

        if (!data.success) {

            return;

        }

        // ===================================
        // Users Chart
        // ===================================

        const usersCanvas =
            document.getElementById(
                "usersChart"
            );

        if (
            usersCanvas &&
            typeof Chart !== "undefined"
        ) {

            new Chart(
                usersCanvas,
                {

                    type: "bar",

                    data: {

                        labels: [
                            "Users",
                            "Voters"
                        ],

                        datasets: [

                            {

                                label:
                                    "Statistics",

                                data: [

                                    data.totalUsers,

                                    data.totalVoters

                                ],

                                backgroundColor: [

                                    "#0d6efd",

                                    "#198754"

                                ]

                            }

                        ]

                    },

                    options: {

                        responsive: true,

                        plugins: {

                            legend: {

                                display: false

                            }

                        }

                    }

                }
            );

        }

        // ===================================
        // Feedback Chart
        // ===================================

        const feedbackCanvas =
            document.getElementById(
                "feedbackChart"
            );

        if (
            feedbackCanvas &&
            typeof Chart !== "undefined"
        ) {

            new Chart(
                feedbackCanvas,
                {

                    type: "pie",

                    data: {

                        labels: [
                            "Feedback"
                        ],

                        datasets: [

                            {

                                data: [
                                    data.totalFeedback
                                ],

                                backgroundColor: [
                                    "#ffc107"
                                ]

                            }

                        ]

                    },

                    options: {

                        responsive: true

                    }

                }
            );

        }

    }

    catch (error) {

        console.log(
            "❌ Chart Error:",
            error
        );

    }

}

// ===================================
// Logout
// ===================================

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );

if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        () => {

            localStorage.removeItem(
                "token"
            );

            localStorage.removeItem(
                "user"
            );

            window.location.href =
                "/login";

        }
    );

}

// ===================================
// Load Everything
// ===================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadStats();

        loadUsers();

        loadVoters();

        loadFeedback();

        loadCharts();

    }
);