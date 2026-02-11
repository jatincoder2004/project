const btn = document.querySelector('.talk');
const content = document.querySelector('.content');

let greeted = false; // 👈 track greeting

/* ========== TEXT TO SPEECH ========== */
function speak(sentence) {
    const text_speak = new SpeechSynthesisUtterance(sentence);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    window.speechSynthesis.speak(text_speak);
}

/* ========== GREETING ========== */
function wishMe() {
    const hr = new Date().getHours();

    if (hr < 12) speak("Good Morning Boss");
    else if (hr < 17) speak("Good Afternoon Boss");
    else speak("Good Evening Boss");
}

/* ========== PAGE LOAD ========== */
window.addEventListener('load', () => {
    // prepare greeting (browser may block it)
    console.log("Badshah is ready");
});

/* ========== SPEECH RECOGNITION ========== */
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "en-US";

recognition.onresult = (event) => {
    const transcript = event.results[event.resultIndex][0].transcript;
    content.textContent = transcript;
    speakThis(transcript.toLowerCase());
};

btn.addEventListener('click', () => {

    // 🔥 GREETING ON WEBSITE START (FIRST USER INTERACTION)
    if (!greeted) {
        speak("Activating Badshah");
        speak("Going online");
        wishMe();
        greeted = true;
    }

    recognition.start();
});

/* ========== COMMAND HANDLER ========== */
function speakThis(message) {
    const speech = new SpeechSynthesisUtterance();
    speech.text = "I did not understand. Please try again.";

    if (message.includes("hello") || message.includes("hey")) {
        speech.text = "Hello Boss";

    } else if (message.includes("how are you")) {
        speech.text = "I am fine Boss. How can I help you";

    } else if (message.includes("your name") || message.includes("name")) {
        speech.text = "My name is Badshah";

    } else if (message.startsWith("open ")) {
        let site = message.replace("open ", "").trim();
        site = site.replace(" dot ", ".");
        if (!site.includes(".")) site += ".com";

        window.open(`https://${site}`, "_blank");
        speech.text = `Opening ${site}`;

    } else if (message.includes("time")) {
        const time = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
        speech.text = `The time is ${time}`;

    } else if (message.includes("date")) {
        speech.text = `Today's date is ${new Date().toDateString()}`;

    } else if (message.includes("wikipedia")) {
        const query = message.replace("wikipedia", "").trim();
        window.open(`https://en.wikipedia.org/wiki/${query}`, "_blank");
        speech.text = `Searching Wikipedia for ${query}`;

    } else {
        window.open(`https://www.google.com/search?q=${message.replace(/ /g, "+")}`, "_blank");
        speech.text = "Here is what I found on Google";
    }

    speech.volume = 1;
    speech.pitch = 1;
    speech.rate = 1;
    window.speechSynthesis.speak(speech);
}
