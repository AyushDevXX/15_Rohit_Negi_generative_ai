import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';
import dotenv from "dotenv"
dotenv.config()

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY })

async function main() {

    let chat_history = [

    ]

    while (true) {
        let user_input = readlineSync.question("user : ")

        if (user_input == "exit") {
            break;
        }

        chat_history.push({
            role: "user",
            parts: [{ text: user_input }]
        })

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: chat_history
        });

        let reply = response.text

        console.log(`assistant : ${reply}`)

        chat_history.push({
            role: "model",
            parts: [{ text: reply }]
        })
    }

    console.log(chat_history)


}

await main();