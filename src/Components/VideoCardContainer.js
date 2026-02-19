import { useEffect, useState } from "react";
import { YOUTUBE_SEARCH_VIDEOS_API, YOUTUBE_VIDEOS_API } from "../Utils/constants";
import { VideoCard } from "./VideoCard";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export const VideoCardContainer = () => {
    const [videos, setVideos] = useState([]);
    const fetchSearchString = useSelector((store) => store.search.searchedString);
    console.log('this is searchedList', fetchSearchString);
    const fecthMostPopularVideos = async () => {
        const data = await fetch(YOUTUBE_VIDEOS_API);
        const json_data = await data.json();
        console.log('ddd', json_data.items);
        setVideos(json_data.items);
        // console.log('these are the data of videos', videos);
    }
    const searchedYouTubeVideos = async () => {
        const data = await fetch(YOUTUBE_SEARCH_VIDEOS_API + fetchSearchString);
        const jsonData = await data.json();
        console.log('these are the searched videos', jsonData.items);
        const normalizedVideos = jsonData.items.map((item) => ({
            id: item.id.videoId,
            snippet: item.snippet,
            statistics: null   // because search API doesn't return it
        }));

        setVideos(normalizedVideos);
    }
    useEffect(() => {
        if (fetchSearchString) {
            console.log('ithe aala ka', fetchSearchString)
            searchedYouTubeVideos()
        } else {
            console.log('ka ithe gelas re', fetchSearchString)
            fecthMostPopularVideos()
        }
    }, [fetchSearchString])
    return (
        <div className="grid grid-cols-3 gap-4 p-4"> {
            videos.map((videoItem) => <Link key={videoItem.id} to={"/watch?v=" + videoItem.id}><VideoCard videoItem={videoItem} /></Link>)
        } </div>
    )
}
