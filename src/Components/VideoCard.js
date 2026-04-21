import { useTheme } from "../Utils/ThemeContext";

export const VideoCard = ({ videoItem }) => {
    const viewCount = videoItem.statistics?.viewCount || "0";
    const { isDark } = useTheme();

    return (
        <div className={`shadow-lg p-2 rounded-lg cursor-pointer transition-colors duration-300 ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
            <img
                className="rounded-lg mx-auto w-full"
                src={videoItem.snippet.thumbnails.high.url}
                alt="thumbnail"
            />

            <h3 className="font-bold mt-2 px-2 py-1">
                {videoItem.snippet.title}
            </h3>

            <p className={`text-sm px-2 py-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {videoItem.snippet.channelTitle}
            </p>

            <p className={`text-sm px-2 py-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {viewCount} views
            </p>
        </div>
    )
}
