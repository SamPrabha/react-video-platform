import { VideoCardContainer } from "./VideoCardContainer";
import { ButtonList } from "./ButtonList";
export const MainContainer = () => {
    return (
        <>
            <div className="flex w-full">
                {/* button list comp */}
                <ButtonList />
            </div>
            <div className="flex w-full justify-center">
                {/* Video card container */}
                <VideoCardContainer />
            </div>
        </>
    )
}