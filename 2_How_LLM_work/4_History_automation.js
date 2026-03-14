import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv"
dotenv.config()

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY })

async function main() {
    const chat = ai.chats.create({
        model: "gemini-2.5-flash",
        history: [],
    });

    const response1 = await chat.sendMessage({
        message: "hello my name is ayush singh",
    });
    console.log("Chat response 1:", response1.text);

    const response2 = await chat.sendMessage({
        message: "what is your name",
    });
    console.log("Chat response 2:", response2.text);

    const response3 = await chat.sendMessage({
        message: "what is my sirname",
    });
    console.log("Chat response 2:", response3.text);
}

await main();


