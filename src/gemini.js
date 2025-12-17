import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = "AIzaSyAlKFfShzisW_reOpR2UqA65xPd_rzdcog";
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-pro-exp-03-25",
});

const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 1000,  // Reduced to avoid excessive tokens
    responseMimeType: "text/plain",
};

async function run(prompt) {
    try {
        console.log("Sending prompt to Gemini AI:", prompt);

        const chatSession = model.startChat({
            generationConfig,
            history: [],
        });

        const result = await chatSession.sendMessage(prompt);

        if (result.response) {
            const responseText = result.response.text();
            console.log("AI Response:", responseText);
            return responseText;
        } else {
            console.error("No response received from AI.");
            return "Sorry, I couldn't process that.";
        }
    } catch (error) {
        console.error("Error in AI Response:", error);
        return "Key API Expired";
    }
}

export default run;
