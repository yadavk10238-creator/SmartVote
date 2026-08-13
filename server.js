console.log("🔥 THIS IS MY SERVER FILE");

// ================================
// Import Packages
// ================================

const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./config/db");

// ================================
// Create Express App
// ================================

const app = express();

const PORT = 3000;

const JWT_SECRET = "smartvote_secret_key";
// ===================================

       
// ================================
// Middleware
// ================================

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true
    })
);

// ================================
// Static Folder
// ================================

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);

// ================================
// JWT Authentication Middleware
// ================================

function verifyToken(req, res, next) {

    const authHeader =
        req.headers["authorization"];

    if (!authHeader) {

        return res.status(401).json({
            success: false,
            message:
                "Access Denied. No Token Provided."
        });

    }

    const token =
        authHeader.split(" ")[1];

    if (!token) {

        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });

    }

    jwt.verify(
        token,
        JWT_SECRET,
        (err, decoded) => {

            if (err) {

                return res.status(403).json({
                    success: false,
                    message:
                        "Token Expired or Invalid"
                });

            }

            req.user = decoded;

            next();

        }
    );

}

// ================================
// Home Page
// ================================

app.get("/", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "index.html"
        )
    );

});

// ================================
// Login Page
// ================================

app.get("/login", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "login.html"
        )
    );

});

// ================================
// Register Page
// ================================

app.get("/register", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "register.html"
        )
    );

});

// ================================
// Dashboard Page
// ================================

app.get("/dashboard", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "dashboard.html"
        )
    );

});

// ================================
// Profile Page
// ================================

app.get("/profile", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "profile.html"
        )
    );

});

// ================================
// Admin Page
// ================================

app.get("/admin", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "admin.html"
        )
    );

});

// ================================
// Chatbot Page
// ================================

app.get("/chatbot", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "chatbot.html"
        )
    );

});

// ================================
// News Page
// ================================

app.get("/news", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "news.html"
        )
    );

});

// ================================
// Polling Booth Page
// ================================

app.get("/polling", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "polling.html"
        )
    );

});

// ================================
// Voter Search Page
// ================================

app.get("/voter-search", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "voter-search.html"
        )
    );

});

// ================================
// Feedback Page
// ================================

app.get("/feedback", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "feedback.html"
        )
    );

});

// ================================
// Voter Registration Page
// ================================

app.get("/voter-registration", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "views",
            "voter-registration.html"
        )
    );

});

// ==================================================
// GET PROFILE
// ==================================================

app.get(
    "/api/profile/:id",
    (req, res) => {

        const id =
            req.params.id;

        const sql = `
            SELECT
                id,
                fullname,
                email,
                mobile
            FROM users
            WHERE id = ?
        `;

        db.query(
            sql,
            [id],
            (err, result) => {

                if (err) {

                    console.log(
                        "❌ Profile Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Database Error"
                    });

                }

                if (result.length === 0) {

                    return res.json({
                        success: false,
                        message:
                            "User Not Found"
                    });

                }

                res.json({
                    success: true,
                    user: result[0]
                });

            }
        );

    }
);

// ==================================================
// UPDATE PROFILE
// ==================================================

app.put(
    "/api/profile/:id",
    (req, res) => {

        const id =
            req.params.id;

        const {
            fullname,
            mobile
        } = req.body;

        if (!fullname || !mobile) {

            return res.status(400).json({
                success: false,
                message:
                    "All fields are required"
            });

        }

        const sql = `
            UPDATE users
            SET
                fullname = ?,
                mobile = ?
            WHERE id = ?
        `;

        db.query(
            sql,
            [
                fullname,
                mobile,
                id
            ],
            (err) => {

                if (err) {

                    console.log(
                        "❌ Profile Update Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Profile Update Failed"
                    });

                }

                res.json({
                    success: true,
                    message:
                        "Profile Updated Successfully"
                });

            }
        );

    }
);

// ==================================================
// REGISTER API
// ==================================================

app.post(
    "/register",
    async (req, res) => {

        const {
            fullname,
            email,
            password,
            mobile
        } = req.body;

        if (
            !fullname ||
            !email ||
            !password ||
            !mobile
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "All fields are required"
            });

        }

        try {

            db.query(
                "SELECT * FROM users WHERE email = ?",
                [email],
                async (
                    err,
                    result
                ) => {

                    if (err) {

                        return res.status(500).json({
                            success: false,
                            message:
                                "Database Error"
                        });

                    }

                    if (result.length > 0) {

                        return res.json({
                            success: false,
                            message:
                                "Email already exists"
                        });

                    }

                    const hashedPassword =
                        await bcrypt.hash(
                            password,
                            10
                        );

                    db.query(
                        `
                        INSERT INTO users
                        (fullname, email, password, mobile)
                        VALUES (?, ?, ?, ?)
                        `,
                        [
                            fullname,
                            email,
                            hashedPassword,
                            mobile
                        ],
                        (err) => {

                            if (err) {

                                return res.status(500).json({
                                    success: false,
                                    message:
                                        "Registration Failed"
                                });

                            }

                            res.json({
                                success: true,
                                message:
                                    "User Registered Successfully"
                            });

                        }
                    );

                }
            );

        }

        catch (error) {

            console.log(error);

            res.status(500).json({
                success: false,
                message:
                    "Server Error"
            });

        }

    }
);

// ==================================================
// LOGIN API
// ==================================================

app.post(
    "/login",
    async (req, res) => {

        const {
            email,
            password
        } = req.body;

        if (!email || !password) {

            return res.status(400).json({
                success: false,
                message:
                    "All fields are required"
            });

        }

        db.query(
            "SELECT * FROM users WHERE email = ?",
            [email],
            async (
                err,
                result
            ) => {

                if (err) {

                    return res.status(500).json({
                        success: false,
                        message:
                            "Database Error"
                    });

                }

                if (result.length === 0) {

                    return res.json({
                        success: false,
                        message:
                            "Invalid Email or Password"
                    });

                }

                const user =
                    result[0];

                const match =
                    await bcrypt.compare(
                        password,
                        user.password
                    );

                if (!match) {

                    return res.json({
                        success: false,
                        message:
                            "Invalid Email or Password"
                    });

                }

                const token =
                    jwt.sign(
                        {
                            id: user.id,
                            email: user.email
                        },
                        JWT_SECRET,
                        {
                            expiresIn: "1h"
                        }
                    );

                res.json({
                    success: true,
                    message:
                        "Login Successful",
                    token,
                    user: {
                        id: user.id,
                        fullname:
                            user.fullname,
                        email:
                            user.email,
                        mobile:
                            user.mobile
                    }
                });

            }
        );

    }
);

// ==================================================
// ==================================================
// ADMIN - GET ALL USERS
// ==================================================

app.get(
    "/users",
    
    (req, res) => {

        const sql = `
            SELECT
                id,
                fullname,
                email,
                mobile
            FROM users
            ORDER BY id DESC
        `;

        db.query(
            sql,
            (err, result) => {

                if (err) {

                    console.log(
                        "❌ Users Fetch Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Failed to Fetch Users"
                    });

                }

                res.json({
                    success: true,
                    users: result
                });

            }
        );

    }
);
// ==================================================
// UPDATE USER
// ==================================================

app.put(
    "/users/:id",
    (req, res) => {

        const id =
            req.params.id;

        const {
            fullname,
            email,
            mobile
        } = req.body;

        const sql = `
            UPDATE users
            SET
                fullname = ?,
                email = ?,
                mobile = ?
            WHERE id = ?
        `;

        db.query(
            sql,
            [
                fullname,
                email,
                mobile,
                id
            ],
            (err) => {

                if (err) {

                    return res.status(500).json({
                        success: false,
                        message:
                            "Update Failed"
                    });

                }

                res.json({
                    success: true,
                    message:
                        "User Updated Successfully"
                });

            }
        );

    }
);

// ==================================================
// DELETE USER
// ==================================================

app.delete(
    "/users/:id",
    (req, res) => {

        const id =
            req.params.id;

        db.query(
            "DELETE FROM users WHERE id = ?",
            [id],
            (err, result) => {

                if (err) {

                    return res.status(500).json({
                        success: false,
                        message:
                            "Delete Failed"
                    });

                }

                if (
                    result.affectedRows === 0
                ) {

                    return res.json({
                        success: false,
                        message:
                            "User Not Found"
                    });

                }

                res.json({
                    success: true,
                    message:
                        "User Deleted Successfully"
                });

            }
        );

    }
);

// ==================================================
// VOTER REGISTRATION
// ==================================================

app.post(
    "/api/voters",
    (req, res) => {

        const {
            name,
            email,
            mobile,
            voter_id
        } = req.body;

        if (
            !name ||
            !email ||
            !mobile
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Name, Email and Mobile are required"
            });

        }

        const sql = `
            INSERT INTO voters
            (name, email, mobile, voter_id)
            VALUES (?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                name,
                email,
                mobile,
                voter_id || null
            ],
            (err, result) => {

                if (err) {

                    console.log(
                        "❌ Voter Registration Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Voter registration failed"
                    });

                }

                res.json({
                    success: true,
                    message:
                        "Voter Registered Successfully",
                    voterId:
                        result.insertId
                });

            }
        );

    }
);

// ==================================================
// VOTER SEARCH
// ==================================================

app.get(
    "/api/voter-search/:voter_id",
    (req, res) => {

        const voter_id =
            req.params.voter_id;

        if (!voter_id) {

            return res.status(400).json({
                success: false,
                message:
                    "Voter ID is required"
            });

        }

        const sql = `
            SELECT
                id,
                name,
                email,
                mobile,
                voter_id,
                created_at
            FROM voters
            WHERE voter_id = ?
            LIMIT 1
        `;

        db.query(
            sql,
            [voter_id],
            (err, results) => {

                if (err) {

                    console.log(
                        "❌ Voter Search Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Database error"
                    });

                }

                if (
                    results.length === 0
                ) {

                    return res.json({
                        success: false,
                        message:
                            "Voter not found"
                    });

                }

                res.json({
                    success: true,
                    voter:
                        results[0]
                });

            }
        );

    }
);

// ==================================================
// ==================================================
// ADMIN - GET ALL VOTERS
// ==================================================

app.get(
    "/api/admin/voters",
    
    (req, res) => {

        const sql = `
            SELECT
                id,
                name,
                email,
                mobile,
                voter_id,
                created_at
            FROM voters
            ORDER BY id DESC
        `;

        db.query(
            sql,
            (err, results) => {

                if (err) {

                    console.log(
                        "❌ Voters Fetch Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Failed to fetch voters"
                    });

                }

                res.json({
                    success: true,
                    voters: results
                });

            }
        );

    }
);

// ==================================================
// ADMIN - DELETE VOTER
// ==================================================

app.delete(
    "/api/admin/voters/:id",
    (req, res) => {

        const id =
            req.params.id;

        db.query(
            "DELETE FROM voters WHERE id = ?",
            [id],
            (err, result) => {

                if (err) {

                    console.log(
                        "❌ Voter Delete Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Voter Delete Failed"
                    });

                }

                if (
                    result.affectedRows === 0
                ) {

                    return res.json({
                        success: false,
                        message:
                            "Voter Not Found"
                    });

                }

                res.json({
                    success: true,
                    message:
                        "Voter Deleted Successfully"
                });

            }
        );

    }
);

// ==================================================
// FEEDBACK SUBMIT API
// ==================================================

app.post(
    "/api/feedback",
    (req, res) => {

        const {
            name,
            email,
            rating,
            message
        } = req.body;

        if (
            !name ||
            !email ||
            !rating ||
            !message
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "All fields are required"
            });

        }

        const sql = `
            INSERT INTO feedback
            (name, email, rating, message)
            VALUES (?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                name,
                email,
                rating,
                message
            ],
            (err) => {

                if (err) {

                    console.log(
                        "❌ Feedback Insert Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Database error"
                    });

                }

                res.json({
                    success: true,
                    message:
                        "Feedback submitted successfully"
                });

            }
        );

    }
);

// ==================================================
// OLD FEEDBACK API
// ==================================================

app.post(
    "/feedback",
    (req, res) => {

        const {
            name,
            email,
            rating,
            message
        } = req.body;

        if (
            !name ||
            !email ||
            !rating ||
            !message
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Please fill all fields"
            });

        }

        const sql = `
            INSERT INTO feedback
            (name, email, rating, message)
            VALUES (?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                name,
                email,
                rating,
                message
            ],
            (err) => {

                if (err) {

                    console.log(
                        "❌ Feedback Insert Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Feedback could not be saved"
                    });

                }

                res.json({
                    success: true,
                    message:
                        "Your feedback has been submitted successfully"
                });

            }
        );

    }
);

// ==================================================
// ==================================================
// ADMIN - GET ALL FEEDBACK
// ==================================================

app.get(
    "/api/admin/feedback",
    (req, res) => {

        const sql = `
            SELECT
                id,
                name,
                email,
                rating,
                message,
                created_at
            FROM feedback
            ORDER BY id DESC
        `;

        db.query(
            sql,
            (err, results) => {

                if (err) {

                    console.log(
                        "❌ Feedback Fetch Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Failed to fetch feedback"
                    });

                }

                res.json({
                    success: true,
                    feedback: results
                });

            }
        );

    }
);
// ==================================================
// ADMIN - DELETE FEEDBACK
// ==================================================

app.delete(
    "/api/admin/feedback/:id",
    (req, res) => {

        const id =
            req.params.id;

        const sql = `
            DELETE FROM feedback
            WHERE id = ?
        `;

        db.query(
            sql,
            [id],
            (err, result) => {

                if (err) {

                    console.log(
                        "❌ Feedback Delete Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Feedback Delete Failed"
                    });

                }

                if (
                    result.affectedRows === 0
                ) {

                    return res.json({
                        success: false,
                        message:
                            "Feedback Not Found"
                    });

                }

                res.json({
                    success: true,
                    message:
                        "Feedback Deleted Successfully"
                });

            }
        );

    }
);

// ==================================================
// ==================================================
// ADMIN - DASHBOARD STATISTICS
// ==================================================

app.get(
    "/api/admin/stats",

    (req, res) => {

        const sql = `
            SELECT
                (SELECT COUNT(*) FROM users)
                    AS totalUsers,

                (SELECT COUNT(*) FROM voters)
                    AS totalVoters,

                (SELECT COUNT(*) FROM feedback)
                    AS totalFeedback
        `;

        db.query(
            sql,
            (err, result) => {

                if (err) {

                    console.log(
                        "❌ Stats Error:",
                        err
                    );

                    return res.status(500).json({
                        success: false,
                        message:
                            "Failed to load statistics"
                    });

                }

                res.json({
                    success: true,

                    totalUsers:
                        result[0].totalUsers,

                    totalVoters:
                        result[0].totalVoters,

                    totalFeedback:
                        result[0].totalFeedback
                });

            }
        );

    }
);
// ================================
// Test Route
// ================================

app.get(
    "/test",
    (req, res) => {

        res.send(
            "✅ Server Working Successfully"
        );

    }
);

// ================================
// Hello Route
// ================================

app.get(
    "/hello",
    (req, res) => {

        res.send(
            "Hello Karan"
        );

    }
);

// ================================
// Database Test
// ================================

app.get(
    "/dbtest",
    (req, res) => {

        db.query(
            "SELECT 1 AS test",
            (err, result) => {

                if (err) {

                    return res.status(500).json({
                        success: false,
                        message:
                            "Database Connection Failed"
                    });

                }

                res.json({
                    success: true,
                    message:
                        "Database Connected Successfully",
                    data:
                        result
                });

            }
        );

    }
);

// ================================
// 404 Route
// ================================

app.use(
    (req, res) => {

        res.status(404).send(
            "404 Page Not Found"
        );

    }
);

// ================================
// Start Server
// ================================

console.log(
    "🔥 Before app.listen"
);

app.listen(
    PORT,
    () => {

        console.log(
            "===================================="
        );

        console.log(
            "✅ SmartVote Server Started"
        );

        console.log(
            `🌐 http://localhost:${PORT}`
        );

        console.log(
            "===================================="
        );

    }
);