import { useEffect, useState } from 'react'
import './App.css'
import { ChatInput } from './components/ChatInput';
import ChatMessaages from './components/ChatMessages';
import { Chatbot } from "supersimpledev"

function App() {
  //lifting up state up
  // const [chatMessaages, setChatMessaages] = useState([])
   const [chatMessaages, setChatMessaages] = useState(JSON.parse(localStorage.getItem('messages')) || []);

  useEffect(()=>{
    localStorage.setItem('message',JSON.stringify(chatMessaages))
  })
  
  return (
    <div className="app-container">
      <ChatMessaages chatMessaages={chatMessaages} />
      <ChatInput chatMessaages={chatMessaages} setChatMessaages={setChatMessaages} />
    </div>
  );
}

export default App
