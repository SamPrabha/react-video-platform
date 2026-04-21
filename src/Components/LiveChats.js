import { useEffect, useState } from "react"
import { ChatMsg } from "./ChatMsg"
import { useDispatch, useSelector } from "react-redux"
import { addMsgs } from "../Utils/LiveChatsSlice";
import { generateRandomMessage, generateRandomName } from "../Utils/helper";
import submitMsg from "../assets/images/submitMsg.png";
import { useTheme } from "../Utils/ThemeContext";

export const LiveChats = () => {
    const addMsgUseDiapatch = useDispatch();
    const chatMsgs = useSelector((store) => store.chat.messages);
    const [chatMsg, setChatMsg] = useState('');
    const { isDark } = useTheme();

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
                <input
                    type="text"
                    className={`w-full border p-2 rounded-lg transition-colors duration-300 ${isDark
                        ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400'
                        : 'border-gray-200 bg-pink-100 text-gray-900'
                    }`}
                    value={chatMsg}
                    onChange={(e) => setChatMsg(e.target.value)}
                />
                <button type="button">
                    <img src={submitMsg} className="w-7" alt="submit" />
                </button>
            </form>
        </>
    )
}
