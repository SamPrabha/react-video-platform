import { useTheme } from "../Utils/ThemeContext";

export const ChatMsg = ({ msgData }) => {
    const { isDark } = useTheme();

    return (
        <div className="flex flex-1 items-center py-2">
            <p className={`border rounded-full h-8 w-8 flex items-center justify-center transition-colors duration-300 ${isDark
                ? 'border-gray-500 bg-gray-600 text-white'
                : 'border-gray-400 bg-gray-300 text-gray-900'
            }`}>
                {msgData.name[0]}
            </p>
            <p className="px-2">{msgData.name}</p>
            <p className="px-1.5 font-bold text-sm"> {msgData.message} </p>
        </div>
    )
}
