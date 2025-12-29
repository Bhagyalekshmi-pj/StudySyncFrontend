import { faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

const socket = io("http://localhost:4000")

const Chats = () => {
  const groupId = "694e60a7c09e9067c6bed72f"
const [message,setMessage] = useState("")
const [messages,setMessages] = useState([])

useEffect(()=>{
   socket.emit("joinGroup",groupId)
   axios.get(`http://localhost:4000/chat/${groupId}`)
   .then(res => setMessages(res.data))
   socket.on("receiveMessage",(msg)=>{
    setMessages(prev=>[...prev,msg])
   })
   return ()=>socket.off("receiveMessage")
},[groupId])

const sendMessage =()=>{
  if(!message.trim()) return

  socket.emit("sendMessage",{
    groupId,
    sender:"You",
    text:message
  })
  setMessage("")
}

  return (
    <div id='chats' className='rounded p-5 m-10 shadow'>

      <h1 className='text-xl'>Deep Learning Study Group</h1>
      <div className="mt-5">
        {messages.map((msg, index) => (
          <div key={index} className={msg.sender =="You" ? "text-right" : ""}>
            <p className='font-semibold'>{msg.sender}</p>
            <p className={`inline-block p-2 rounded ${msg.sender =="You" ? "bg-amber-950 text-white" : "bg-gray-300"}`}>{msg.text}</p>
          </div>
        ))
          }
      </div>

      <div className='flex gap-2 mt-5'>
        <input value={message} onChange={(e)=>setMessage(e.target.value)} type="text" placeholder='Type your message...' className='bg-gray-200 w-full p-2 rounded' />
        <FontAwesomeIcon onClick={sendMessage} icon={faPaperPlane} className=' text-xl p-3 bg-amber-950 rounded text-white' />

      </div>
    </div>
  )
}

export default Chats