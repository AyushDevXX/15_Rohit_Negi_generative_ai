import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';
import fs from "fs"
import path from "path";
import dotenv from "dotenv"
dotenv.config()

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

async function main() {

    const promptPath = path.resolve("./girlfriend_prompt.txt");

    const system_prompt = fs.readFileSync(promptPath, "utf-8")

    let chat_history = []

    while (true) {

        let user_input = readlineSync.question("you : ")

        if(user_input === "exit"){
            break;
        }

        chat_history.push({
            role: "user",
            parts: [{ text: user_input }]
        })

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: chat_history,
            config: {
                systemInstruction: `${system_prompt}`
            },
        });

        let bot_response = response.text

        console.log(`gf : ${bot_response}`)

        chat_history.push({
            role : "model",
            parts : [{text : bot_response}]
        })

    }
}

await main();