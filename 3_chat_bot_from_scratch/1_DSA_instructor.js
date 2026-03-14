import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv"
dotenv.config()

const ai = new GoogleGenAI({apiKey : process.env.GOOGLE_API_KEY});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "who is the president of usa",
    config: {
      systemInstruction: `You are a data structures and algorithm(DSA) instructor you will only reply to the problem
      related to data structures and algorith. you have to solve query of user in simplest way if user ask any question
      which is not related to data structures and algorithm reply him rudely
      Example : if user ask, how are you 
      you will reply : you dumb, ask me some sensible question related to DSA, like this message you can reply anything more rude manner.
      you have to reply him rudely if question is not related to data structures & algorithm(DSA)
      else reply him politely with simplest explaination.`,
    },
  });
  console.log(response.text);
}

await main();