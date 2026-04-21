import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { useTheme } from "../Utils/ThemeContext";

export const BodyContainer = () => {
    const { isDark } = useTheme();

    return (
        <div className={`flex min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
            <Sidebar />
            <div className="flex flex-col flex-1 p-4">
                <Outlet />
            </div>
        </div>
    )
}
