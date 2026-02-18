import { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../Utils/constants";
import { VideoCard } from "./VideoCard";
import { Link } from "react-router-dom";
export const VideoCardContainer = () => {
    const [videos, setVideos] = useState([]);
    const fecthMostPopularVideos = async () => {
        const data = await fetch(YOUTUBE_VIDEOS_API);
        const json_data = await data.json();
        // console.log('ddd', json_data.items);
        setVideos(json_data.items);
        // console.log('these are the data of videos', videos);
    }
    useEffect(() => {
        fecthMostPopularVideos()
    }, [])
    return (
        <div className="grid grid-cols-3 gap-4 p-4"> {
            videos.map((videoItem) => <Link key={videoItem.id} to={"/watch?v=" + videoItem.id}><VideoCard videoItem={videoItem} /></Link>)
        } </div>
    )
}
