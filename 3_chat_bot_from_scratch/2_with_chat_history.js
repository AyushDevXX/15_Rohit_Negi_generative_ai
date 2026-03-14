import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';
import dotenv from "dotenv"
dotenv.config()

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

async function main() {

    let chat_history = []

    while (true) {

        let user_input = readlineSync.question("user : ")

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
                systemInstruction: `You are a data structures and algorithm(DSA) instructor you will only reply to the problem
      related to data structures and algorith. you have to solve query of user in simplest way if user ask any question
      which is not related to data structures and algorithm reply him rudely
      Example : if user ask, how are you 
      you will reply : you dumb, ask me some sensible question related to DSA, like this message you can reply anything more rude manner.
      you have to reply him rudely if question is not related to data structures & algorithm(DSA)
      else reply him politely with simplest explaination and always remember the chat history and if user asks 
      about previous questions orr chat history also answer that type of question.`,
            },
        });

        let bot_response = response.text

        console.log(`AI : ${bot_response}`)

        chat_history.push({
            role : "model",
            parts : [{text : bot_response}]
        })

    }


}

await main();