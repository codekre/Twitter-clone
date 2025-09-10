document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menu-btn");
    const closeBtn = document.getElementById("close-btn");
    const darkModeToggle = document.getElementById("dark-mode-toggle");

    // Show sidebar
    menuBtn.addEventListener("click", () => {
        sidebar.classList.add("active");
    });

    // Hide sidebar
    closeBtn.addEventListener("click", () => {
        sidebar.classList.remove("active");
    });

    // Dark Mode Toggle
    darkModeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });

    // Load existing tweets on page load
    loadTweets();
});

// Function to fetch and display tweets
async function loadTweets() {
    try {
        let response = await fetch("/api/tweets");
        let tweets = await response.json();
        displayTweets(tweets);
    } catch (error) {
        console.error("Error loading tweets:", error);
    }
}

// Function to add a new tweet (Text Only)
async function addTweet() {
    let tweetInput = document.getElementById("tweet-input").value.trim();
    let username = localStorage.getItem("loggedInUser") || "Guest";

    if (tweetInput === "") {
        alert("Enter a valid tweet!");
        return;
    }

    let tweetData = {
        user: username,
        text: tweetInput
    };

    try {
        let response = await fetch("/api/tweets", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tweetData)
        });

        if (!response.ok) throw new Error("Failed to post tweet");

        document.getElementById("tweet-input").value = ""; // Clear input field
        await loadTweets(); // Reload tweets after posting
    } catch (error) {
        console.error("Error posting tweet:", error);
    }
}

// Function to display tweets
function displayTweets(tweets) {
    let tweetFeed = document.getElementById("tweet-feed");
    tweetFeed.innerHTML = "";

    tweets.forEach(tweet => {
        let tweetElement = document.createElement("div");
        tweetElement.classList.add("tweet");

        tweetElement.innerHTML = `<p><b>${tweet.user}:</b> ${tweet.text}</p>`;

        tweetFeed.prepend(tweetElement);
    });
}

// Event listener for tweet button
document.getElementById("tweet-btn").addEventListener("click", addTweet);
