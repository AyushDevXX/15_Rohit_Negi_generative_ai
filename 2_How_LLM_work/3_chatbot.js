import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';
import dotenv from "dotenv"
dotenv.config()

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY })

let chat_history = []

async function chatting(user_input) {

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

async function main() {

    let user_input = readlineSync.question("user : ")

    if(user_input === "exit"){
        console.log(chat_history)
        return
    }
    await chatting(user_input)
    main()
}

main()