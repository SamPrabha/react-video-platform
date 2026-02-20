import { useEffect, useState } from "react"
import { ChatMsg } from "./ChatMsg"
import { useDispatch, useSelector } from "react-redux"
import { addMsgs } from "../Utils/LiveChatsSlice";
import { generateRandomMessage, generateRandomName } from "../Utils/helper";
import submitMsg from "../assets/images/submitMsg.png";
// import { v4 as uuidv4 } from "uuid";

export const LiveChats = () => {
    const addMsgUseDiapatch = useDispatch(); // updating /adiing the msgs to the chat slice via reducer
    const chatMsgs = useSelector((store) => store.chat.messages);
    const [chatMsg, setChatMsg] = useState('');
    // api polling
    useEffect(() => {
        const timeInterval = setInterval(() => {
            addMsgUseDiapatch(addMsgs({
                id: crypto.randomUUID(),
                name: generateRandomName(),
                message: generateRandomMessage()
            }))
        }, 2000);
        return () => {
            clearInterval(timeInterval);
        }
    }, [])

    return (
        <>
            <div className="p-3 flex flex-col h-full">
                <div className="overflow-y-scroll">
                    {
                        chatMsgs.map((msg) => <ChatMsg key={msg.id} msgData={msg} />)
                    }
                </div>
            </div>
            <form className="flex justify-between my-2" onSubmit={
                (e) => {
                    e.preventDefault();
                    addMsgUseDiapatch(addMsgs({
                        id: crypto.randomUUID(), name: 'Samruddhi Dhaygude', message: chatMsg
                    }))
                    setChatMsg('');
                }
            }>
                <input type="text" className="w-full border border-gray-200 bg-pink-100 p-2 rounded-lg" value={chatMsg} onChange={(e) => setChatMsg(e.target.value)} />
                <button type="button"> <img src={submitMsg} className="w-7" alt="submit" /> </button>
            </form>
        </>
    )
}