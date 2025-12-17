import React from "react";
import "./App.css";
import va from "./assets/ai.png";
import speakimg from "./assets/speak.gif";
import aigif from "./assets/aiVoice.gif";
import { CiMicrophoneOn } from "react-icons/ci";
import { useContext } from "react";
import { DataContext } from "./context/UserContext";

function App() {
    let { recognition,speaking,setspeaking,prompt,setprompt,response,setresponse} = useContext(DataContext);

    return (
        <div className="main">
            <img src={va} alt="Shifra AI Assistant" id="shifra" />
            <span>I'm Shifra, Your Advanced Virtual Assistant</span>
            {!speaking? <button onClick={() => {
                setprompt("Listening...")
                setspeaking(true)
                setresponse(false)
                recognition.start()
            }}>Click here <CiMicrophoneOn /></button>
            :
            <div className="response">
                {!response? <img src={speakimg} alt="" id="speak" /> : <img src={aigif} alt="" id="aigif" /> }
                
                <p>{prompt}</p>
            </div>
            }
            
        </div>
    );
}

export default App;
