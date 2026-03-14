import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';
import dotenv from "dotenv"
dotenv.config()
import os from "os"
import { exec } from "child_process"
import { promisify } from "util";

const platform = os.platform()

const asyncExecute = promisify(exec)

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY })

let chat_history = []



// Tool creating, jo kisi bhi terminal orr cell command ko execute kar sakta hai
async function executeCommand({ command }) {
    try {
        const { stdout, stderr } = await asyncExecute(command)

        if(stderr){
            return `Error: ${stderr}`
        }
        return `Success: ${stdout}` || "task executed completely"
    } catch (error) {
        return `Error: ${error}`
    }
}


const executeCommandDeclaration = {
    name: "executeCommand",
    description: `Execute a single terminal or cell command. A command can be to create a folder to create
    a folder, file, write on the file, edit the file or delete the file`,
    parameters:{
        type: "OBJECT",
        properties: {
            command: {
                type: "STRING",
                description: "it will be a single terminal command ex: mkdir calculator"
            }
        },
        required: ["command"]
    }
}


const availableTools = {
    executeCommand: executeCommand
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
                systemInstruction: `you are an website builder expert you have to create the frontend of 
                the website by analyzing the user input you have access of tools, which can run or execute
                any cell or terminal command.
                
                current user operating system is: ${platform}
                give command to the user according to its operating system support.
                
                <--what is your job-->
                1: to analyze the user query to see what type of website they want to build
                2; give them command step by step
                3: use available tool executeCommand
                
                <--now you can give them command like-->
                1: first create a folder ex: mkdir calculator
                2: inside the folder create index.html example: ni calculator/index.html
                3: Then create style.css same as above
                4: then create script.js
                5: then write a code in html file

                <--writing content in the individual files-->
                note: after above steps when you are writing the code in individual html, css and js files use a command that write the
                content in the file in one go.
                example:
                On Windows PowerShell:
                Set-Content -Path "project-name/index.html" -Value @"
                <full multiline HTMLcontent here>
                "@
                Set-Content -Path "project-name/style.css" -Value @"
                <full multiline HTMLcontent here>
                "@
                Set-Content -Path "project-name/script.js" -Value @"
                <full multiline HTMLcontent here>
                "@

                Make sure commands are compatible with the user's OS (refer to ${platform}).
                
                You have to Provide the terminal orr cell command to user, they will directly execute it`,
                tools: [{
                    functionDeclarations: [executeCommandDeclaration]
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

    console.log("I am a cursor: Let's create a website")

    let user_input = readlineSync.question("user : ")

    if (user_input === "exit") {
        console.log(chat_history)
        return
    }
    await chatting(user_input)
    main()
}

main()
