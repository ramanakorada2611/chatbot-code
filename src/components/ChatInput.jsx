import { useState } from "react"
import { Chatbot } from "supersimpledev"
import './ChatInput.css'

export function ChatInput({ chatMessaages, setChatMessaages }) {

    const [inputText, setInputText] = useState('')

    function InputText(event) {
        setInputText(event.target.value) //set value 
    }

    async function SendMessage() {

        // console.log(inputText)
        const newChatMessage = [
            ...chatMessaages, //copy array list
            {
                key: crypto.randomUUID(),
                message: inputText,
                sender: "user",
            }
        ]
        setChatMessaages(newChatMessage)


        const response = await Chatbot.getResponse(inputText)
        //    console.log(response)

        setChatMessaages([
            ...newChatMessage, //copy array list
            {
                key: crypto.randomUUID(),
                message: response,
                sender: "robot",
            }
        ])
        setInputText('')
    }


    async function OnKey(event) {
        // console.log(event.key)
        if (event.key === "Enter") {
            // console.log(inputText)
            const newChatMessage = [
                ...chatMessaages, //copy array list
                {
                    key: crypto.randomUUID(),
                    message: inputText,
                    sender: "user",
                }
            ]

            setChatMessaages(newChatMessage)

            const response = await Chatbot.getResponse(inputText)

            setChatMessaages([
                ...newChatMessage, //copy array list
                {
                    key: crypto.randomUUID(),
                    message: response,
                    sender: "robot",
                }
            ])

            setInputText('')
        } else if (event.key === "Escape") {
            setInputText('')
        }
    }

    function ClearMessage(){
        setChatMessaages([])
    }

    return (
        <div className="chat-input-container">
            <input onChange={InputText} placeholder="Send a message to Chatbot" size="40" value={inputText} onKeyDown={OnKey} className="chat-input" />
            <button onClick={SendMessage} className="send-button" >Send</button>
            <button onClick={ClearMessage} className="clear-button" >Clear</button>
        </div>
    );
}