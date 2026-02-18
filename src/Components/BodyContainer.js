import { Outlet } from "react-router-dom";
// import { MainContainer } from "./MainContainer";
import { Sidebar } from "./Sidebar";
// import { WatchVideo } from "./WatchVideo";


export const BodyContainer = () => {
    return (
        <div className='flex'>
            <Sidebar />
            <div className="flex flex-col flex-1 p-4">
                <Outlet />
            </div>
        </div>
    )
}


