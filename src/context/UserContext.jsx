import React, { createContext, useState } from "react"; // ✅ Added useState
import run from "../gemini";

export const DataContext = createContext();

function UserContext({ children }) {
    let [speaking, setspeaking] = useState(false); // ✅ Now this works correctly
    let [prompt, setprompt] = useState("Listening...")
    let [response, setresponse] = useState(false);


    function speak(text) {
        let text_speak = new SpeechSynthesisUtterance(text);
        text_speak.volume = 1;
        text_speak.rate = 1;
        text_speak.pitch = 1;
        text_speak.lang = "hi-GB";
        window.speechSynthesis.speak(text_speak);
    }
    async function aiResponse(prompt) {
        try {
            console.log("User input:", prompt);
            let text = await run(prompt);
            let newText = text.split("**") && text.split("*") && text.replace("google", "Dhaval Parmar") && text.replace("Google", "Dhaval Parmar");

            console.log("Received from AI:", newText);
            setprompt(newText);
            speak(newText);
            setresponse(true);
            setTimeout(() => {
                setspeaking(false);
            }, 8000)


            return newText;
        } catch (error) {
            console.error("AI Response Error:", error);
        }
    }
    let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = new SpeechRecognition();

    recognition.onresult = (e) => {
        let transcript = e.results[e.resultIndex][0].transcript;
        console.log("User Said:", transcript);
        setprompt(transcript);

        takeCommand(transcript.toLowerCase());
    }

    function takeCommand(command) {
        command = command.toLowerCase();

        // -------- GREETING --------
        if (command.includes("hello") || command.includes("hi")) {
            const msg = "Hello! How can I help you?";
            speak(msg);
            setprompt(msg);
            setresponse(true);
            setTimeout(() => setspeaking(false), 3000);
        }

        // -------- WHO ARE YOU --------
        else if (command.includes("who are you")) {
            speak("I am your personal voice assistant.");
            setresponse(true);
        }

        

        // -------- OPEN YOUTUBE --------
        else if (command.includes("open") && command.includes("youtube")) {
            window.open("https://www.youtube.com/", "_blank");
            speak("Opening YouTube");
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- OPEN GOOGLE --------
        else if (command.includes("open") && command.includes("google")) {
            window.open("https://www.google.co.in/", "_blank");
            speak("Opening Google");
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- FACEBOOK --------
        else if (command.includes("open") && command.includes("facebook")) {
            window.open("https://www.facebook.com/", "_blank");
            speak("Opening Facebook");
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- INSTAGRAM --------
        else if (command.includes("open") && command.includes("instagram")) {
            window.open("https://www.instagram.com/", "_blank");
            speak("Opening Instagram");
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- LINKEDIN --------
        else if (command.includes("open") && command.includes("linkedin")) {
            window.open("https://www.linkedin.com/", "_blank");
            speak("Opening LinkedIn");
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- TIME --------
        else if (command.includes("time")) {
            let time = new Date().toLocaleString(undefined, {
                hour: "numeric",
                minute: "numeric"
            });
            speak(`The time is ${time}`);
            setprompt(time);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- DATE --------
        else if (command.includes("date")) {
            let date = new Date().toLocaleString(undefined, {
                day: "numeric",
                month: "short"
            });
            speak(`Today's date is ${date}`);
            setprompt(date);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- DAY --------
        else if (command.includes("day")) {
            const day = new Date().toLocaleString(undefined, { weekday: "long" });
            speak(`Today is ${day}`);
            setprompt(day);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- YEAR --------
        else if (command.includes("year")) {
            const year = new Date().getFullYear();
            speak(`The current year is ${year}`);
            setprompt(year);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- BATTERY STATUS --------
        else if (command.includes("battery")) {
            navigator.getBattery().then(battery => {
                let level = Math.round(battery.level * 100);
                const msg = `Your battery level is ${level} percent`;
                speak(msg);
                setprompt(msg);
            });
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- OPEN CALCULATOR --------
        else if (command.includes("open") && command.includes("calculator")) {
            window.open("https://www.google.com/search?q=calculator", "_blank");
            speak("Opening calculator");
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- OPEN WEATHER --------
        else if (command.includes("weather")) {
            window.open("https://www.google.com/search?q=weather", "_blank");
            speak("Showing weather report");
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- GOOGLE SEARCH --------
        else if (command.includes("search")) {
            let query = command.replace("search", "").trim();
            window.open(`https://www.google.com/search?q=${query}`, "_blank");
            speak(`Searching for ${query}`);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- OPEN GMAIL --------
        else if (command.includes("open") && command.includes("gmail")) {
            window.open("https://mail.google.com/", "_blank");
            speak("Opening Gmail");
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- OPEN MAPS --------
        else if (command.includes("open") && command.includes("map")) {
            window.open("https://www.google.com/maps", "_blank");
            speak("Opening Google Maps");
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        else if (command.includes("what is javascript")) {
            const answer = "JavaScript is a programming language used to create dynamic and interactive websites.";
            speak(answer);
            setprompt(answer);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);

        }
        // -------- WHAT IS SQL --------
        else if (command.includes("what is sql")) {
            const answer = "SQL stands for Structured Query Language. It is used to manage data in databases.";
            speak(answer);
            setprompt(answer);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);

        }
        // -------- WHAT IS JAVA --------
        else if (command.includes("what is java")) {
            const answer = "Java is a high level object oriented programming language.";
            speak(answer);
            setprompt(answer);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);

        }
        // -------- WHAT IS REACT --------
        else if (command.includes("what is react")) {
            const answer = "React is a JavaScript library used to build user interfaces.";
            speak(answer);
            setprompt(answer);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);

        }

        // -------- FLIP COIN --------
        else if (command.includes("flip coin")) {
            const result = Math.random() < 0.5 ? "Heads" : "Tails";
            speak(`It's ${result}`);
            setprompt(result);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- ROLL DICE --------
        else if (command.includes("roll dice")) {
            const result = Math.floor(Math.random() * 6) + 1;
            speak(`You got ${result}`);
            setprompt(result);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- RANDOM NUMBER --------
        else if (command.includes("random number")) {
            const num = Math.floor(Math.random() * 100);
            speak(`Your random number is ${num}`);
            setprompt(num);
            setresponse(true);
            setTimeout(() => setspeaking(false), 4000);
        }

        // -------- THANK YOU --------
        else if (command.includes("thank you")) {
            const msg = "You're welcome!";
            speak(msg);
            setprompt(msg);
            setresponse(true);
            setTimeout(() => setspeaking(false), 3000);
        }

        

        // -------- DEFAULT AI RESPONSE --------
        else {
            aiResponse(command);
        }
    }



    let value = { recognition, speak, aiResponse, speaking, setspeaking, prompt, setprompt, response, setresponse };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
}

export default UserContext;
