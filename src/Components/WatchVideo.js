import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { closeMenu } from "../Utils/menuSlice";
import { useSearchParams } from "react-router-dom";
import { Comments } from "./Comments";

export const WatchVideo = () => {
    const [searchParams] = useSearchParams();
    // console.log('these are the searchparams', searchParams.get("v"));
    const menuDispatch = useDispatch(); // to make menu close by default
    useEffect(() => {
        menuDispatch(closeMenu())
    }, [])

    return (
        <div className="p-2">
            <iframe width="1300" height="650" src={"https://www.youtube.com/embed/" + searchParams.get("v")} title="YouTube video player" frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen>
            </iframe>
            {/* comments */}
            <Comments />
        </div>
    )
}