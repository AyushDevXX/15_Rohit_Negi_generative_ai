import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv"
dotenv.config()

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY })

async function main() {

    let chat_history = [
        {
            role: "user",
            parts: [{text: "bhai mera naam ayush dhek hai. mujhe ye bata tujhe kisne banaaya hai."}]
        },
        {
            role: "model",
            parts: [{text: "Tumhara sawaal bilkul theek hai. Mujhe Google ne banaya hai. Main ek bada bhasha model hoon jise Google ne train kiya hai taaki main alag-alag tarah ki jaankari de sakoon aur tumhare sawaalon ka jawab de sakoon."}]
        },
        {
            role: "user",
            parts: [{text: "mera naam bata."}]
        },
        {
            role: "model",
            parts: [{text: "Tumhara naam **Ayush Dhek** hai, jaisa ki tumne shuru mein hi bataya tha."}]
        },
        {
            role: "user",
            parts: [{text: "mera sirname kya hai"}]
        },
        {
            role: "model",
            parts: [{text: "Tumhara surname **Dhek** hai."}]
        },
        {
            role: "user",
            parts: [{text: "abhi tak jo bhi hamne baat ki uski summary de bilkul choti si"}]
        },
    ]

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: chat_history
    });

    console.log(response.text)

}

await main();