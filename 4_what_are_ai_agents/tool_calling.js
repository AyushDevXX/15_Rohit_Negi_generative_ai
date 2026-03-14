import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';
import dotenv from "dotenv"
dotenv.config()

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY })

let chat_history = []

function sum({ num1, num2 }) {
    return num1 + num2;
}

function prime({ num }) {
    if (num <= 1) {
        return false
    }
    for (let i = 2; i < Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false
        }
    }
    return true
}


async function getCryptoPrice({ coin }) {
    const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=usd`)
    const data = await response.json()
    return data
}

const sumDeclaration = {
    name: "sum",
    description: "get the sum of two numbers",
    parameters: {
        type: "OBJECT",
        properties: {
            num1: {
                type: "NUMBER",
                description: "it will be first number for addition eg : 10",
            },
            num2: {
                type: "NUMBER",
                description: "it will be second number for addition eg : 23",
            }
        },
        required: ["num1", "num2"]
    }
}

const primeDeclaration = {
    name: "prime",
    description: "check whether the number is prime or not",
    parameters: {
        type: "OBJECT",
        properties: {
            num: {
                type: "NUMBER",
                description: "it will be the number to check if it is prime or not eg : 13",
            }
        },
        required: ["num"]
    }
}

const cryptoDeclaration = {
    name: "getCryptoPrice",
    description: "get the current price of any crypto currency like bitcoin",
    parameters: {
        type: "OBJECT",
        properties: {
            coin: {
                type: "STRING",
                description: "it will be the crypto currency name eg : bitcoin",
            }
        },
        required: ["coin"]
    }
}

const availableTools = {
    sum: sum,
    prime: prime,
    getCryptoPrice: getCryptoPrice
}

async function chatting(user_input) {

    chat_history.push({
        role: "user",
        parts: [{ text: user_input }]
    })

    while (true) {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: chat_history,
            config: {
                systemInstruction: `you are an ai agent, you have access of three available tools like 
                to find sum of two numbers, get crypto price of any currency and find a number is prime
                or not.
                
                User these tools whenever required to answer user query.
                if user asks general questions you can answer it directly if you don't need help
                of these three tools`,
                tools: [{
                    functionDeclarations: [sumDeclaration, primeDeclaration, cryptoDeclaration]
                }]
            }
        });

        if (response.functionCalls && response.functionCalls.length > 0) {

            console.log(response.functionCalls[0])

            const { name, args } = response.functionCalls[0]

            const funCall = availableTools[name]

            const result = await funCall(args)

            const functionResponsePart = {
                name: name,
                response: {
                    result: result
                }
            }

            //  Push model's function call
            chat_history.push({
                role: "model",
                parts: [
                    { functionCall: response.functionCalls[0] }
                ]
            })

            // result ko histry mai push karo
            chat_history.push({
                role: "user",
                parts: [{ functionResponse: functionResponsePart }]
            })

        }
        else {
            const result = response.text;

            chat_history.push({
                role: "model",
                parts: [{ text: result }]
            })

            console.log(`assistant: ${result}`)
            break
        }
    }
}




async function main() {

    let user_input = readlineSync.question("user : ")

    if (user_input === "exit") {
        console.log(chat_history)
        return
    }
    await chatting(user_input)
    main()
}

main()
