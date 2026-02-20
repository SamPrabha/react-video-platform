export const ChatMsg = ({ msgData }) => {
    return (
        <div className="flex flex-1 items-center py-2">
            <p className="border border-gray-400 bg-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
                {msgData.name[0]}
            </p>
            <p className="px-2">{msgData.name}</p>
            <p className="px-1.5 font-bold text-sm"> {msgData.message} </p>
        </div>
    )
}