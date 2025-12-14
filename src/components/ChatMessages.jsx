import { useEffect, useRef } from "react";
import { ChatMessaage } from "./ChatMessage";
import './ChatMessages.css'
function ChatMessaages({ chatMessaages }) {

    const chatMessageRef = useRef(null);
    useEffect(() => {
        // console.log(chatMessageRef)
        const containerEle = chatMessageRef.current;
        if (containerEle) {
            containerEle.scrollTop = containerEle.scrollHeight;
        }
    }, [chatMessaages])

    return (
        <div className="chat-messages-container" ref={chatMessageRef}>
            {
                chatMessaages.length === 0 ? (
                    <div className="default-text-container">
                        <p>Welcome to the chatbot project! Send a message using the textbox below.</p>
                    </div>
                ) :
                    chatMessaages.map((element) => {
                        return (
                            <ChatMessaage
                                key={element.key}
                                message={element.message}
                                sender={element.sender}
                            />
                        );
                    })}

        </div>
    );
}

export default ChatMessaages;