export const VideoCard = ({ videoItem }) => {
    // console.log('this is from card', videoItem);
    const viewCount = videoItem.statistics?.viewCount || "0";
    return (
        <div className="shadow-lg p-2 rounded-lg cursor-pointer">
            <img
                className="rounded-lg mx-auto w-full"
                src={videoItem.snippet.thumbnails.high.url}
                alt="thumbnail"
            />

            <h3 className="font-bold mt-2 px-2 py-1">
                {videoItem.snippet.title}
            </h3>

            <p className="text-gray-600 text-sm px-2 py-1">
                {videoItem.snippet.channelTitle}
            </p>

            <p className="text-gray-500 text-sm px-2 py-1">
                {viewCount} views
            </p>
        </div>
    )
}