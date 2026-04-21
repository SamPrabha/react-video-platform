import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { closeMenu } from "../Utils/menuSlice";
import { useSearchParams } from "react-router-dom";
import { Comments } from "./Comments";
import { LiveChats } from "./LiveChats";
import { useTheme } from "../Utils/ThemeContext";

export const WatchVideo = () => {
    const [searchParams] = useSearchParams();
    const menuDispatch = useDispatch();
    const { isDark } = useTheme();

    useEffect(() => {
        menuDispatch(closeMenu())
    }, [])

    return (
        <div className="p-2">
            <div className="flex">
                <div>
                    <iframe width="1300" height="650"
                        src={"https://www.youtube.com/embed/" + searchParams.get("v")}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen>
                    </iframe>
                </div>
                {/* live chats */}
                <div className={`mx-2 border rounded-lg w-full h-[650px] flex flex-col transition-colors duration-300 ${isDark
                    ? 'border-gray-600 bg-gray-800 text-white'
                    : 'border-gray-300 bg-gray-100 text-gray-900'
                }`}>
                    <LiveChats />
                </div>
            </div>
            <div>
                {/* comments */}
                <Comments />
            </div>
        </div>
    )
}
