// ===================================
// SmartVote AI Chatbot
// ===================================

const chatBox =
    document.getElementById("chatBox");

const userInput =
    document.getElementById("userInput");

const typing =
    document.getElementById("typingIndicator");

// ===================================
// Send Message
// ===================================

function sendMessage() {

    const message =
        userInput.value.trim();

    if (message === "") {

        return;

    }

    // User Message
    chatBox.innerHTML += `

        <div class="user-message">

            ${message}

        </div>

    `;

    userInput.value = "";

    typing.style.display = "block";

    chatBox.scrollTop =
        chatBox.scrollHeight;

    setTimeout(() => {

        typing.style.display = "none";

        botReply(message);

    }, 1000);

}
// ===================================
// Press Enter to Send
// ===================================

userInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        sendMessage();

    }

});
// ===================================
// Bot Reply
// ===================================

function botReply(message) {

    let reply = "";

    const question = message.toLowerCase();

    if (question.includes("who can vote")) {

        reply =
        "Every Indian citizen who is 18 years or older and whose name is in the voter list can vote.";

    }

    else if (question.includes("how to register")) {

        reply =
        "Go to the Voter Registration page and submit your details to register.";

    }

    else if (question.includes("documents")) {

        reply =
        "You need Aadhaar Card, Address Proof, Age Proof and Passport Size Photo.";

    }

    else if (question.includes("polling booth")) {

        reply =
        "Open the Polling Booth page from the dashboard to find your nearest polling booth.";

    }

    else if (question.includes("voter id")) {

        reply =
        "Open the Voter Search page and search using your Voter ID.";

    }

    else if (question.includes("feedback")) {

        reply =
        "You can submit your valuable feedback from the Feedback page.";

    }

    else if (question.includes("news")) {

        reply =
        "Visit the Election News page to read the latest election updates.";

    }

    else {

        reply =
        "Sorry! I don't understand your question. Please ask election-related questions.";

    }

    chatBox.innerHTML += `

        <div class="bot-message">

            🤖 ${reply}

        </div>

    `;

    chatBox.scrollTop = chatBox.scrollHeight;

}
// ===================================
// Auto Focus
// ===================================

window.onload = function () {

    userInput.focus();

};

// ===================================
// Auto Scroll Function
// ===================================

function scrollToBottom() {

    chatBox.scrollTop = chatBox.scrollHeight;

}

// ===================================
// Clear Chat Function
// ===================================

function clearChat() {

    chatBox.innerHTML = `

        <div class="bot-message">

            👋 Hello!

            <br><br>

            I am SmartVote AI.

            <br><br>

            Ask me anything about Voting & Elections.

        </div>

    `;

    userInput.focus();

}