import { useRef, useState, useEffect } from "react"
import "./chatbot.css"

function Chatbot({ closeChat }) {
    const [data, setData] = useState([])
    const inputRef = useRef()
    const messagesEndRef = useRef()

    const senddata = async () => {
        const userText = inputRef.current.value.trim()
        if (!userText) return

        // Add user message
        const userMsg = { data: userText, sender: "user" }
        setData(prev => [...prev, userMsg])

        inputRef.current.value = ""

        try {
            const res = await fetch("https://chat-bot-5rtm.onrender.com/chat/chatbot", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ message: userText })
            })

            const result = await res.json()

            const botMsg = { data: result.reply, sender: "robot" }
            setData(prev => [...prev, botMsg])

        } catch (err) {
            setData(prev => [...prev, { data: "Server error ⚠️", sender: "robot" }])
            console.log(err)
        }
    }

    // Auto scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [data])

    return (
        <>
           

            <div className="chat-container">

                <div className="chat-header">
                    <span>Chatbot</span>
                    <button className="close-btn" onClick={closeChat}>✖</button>
                </div>

                <div className="chat-messages">
                    {data.map((e, i) => (
                        <div key={i} className={`message-row ${e.sender}`}>
                            <div className="message-bubble">{e.data}</div>
                        </div>
                    ))}
                    <div ref={messagesEndRef}></div>
                </div>

                <div className="chat-input-area">
                    <input
                        ref={inputRef}
                        placeholder="Type message..."
                        onKeyDown={(e) => {
                            if (e.key === "Enter") senddata()
                        }}
                    />
                    <button onClick={senddata}>Send</button>
                </div>

            </div>
        </>
    )
}

export default Chatbot