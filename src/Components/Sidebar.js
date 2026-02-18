import home from "../assets/images/homeicon.svg";
import setting from "../assets/images/settings.svg";
import help from "../assets/images/helpicon.svg";
import feedback from "../assets/images/feedback.svg";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
export const Sidebar = () => {
    const showSidebar = useSelector((store) => store.menu.isMenuOpen)
    if (!showSidebar) return null //early return pattern
    return (
        <aside className="w-56 h-screen p-4 space-y-4 bg-white shadow-md">
            <div className="flex items-center space-x-3 p-2 hover:bg-gray-300 cursor-pointer">
                <img src={home} alt="Home" />
                <h2> <Link to="/">Home</Link> </h2>
            </div>
            <div className="flex items-center space-x-3 p-2 hover:bg-gray-300 cursor-pointer">
                <img src={setting} alt="Settings" />
                <h2>Settings</h2>
            </div>
            <div className="flex items-center space-x-3 p-2 hover:bg-gray-300 cursor-pointer">
                <img src={help} alt="Help" />
                <h2>Help</h2>
            </div>
            <div className="flex items-center p-2 space-x-3 hover:bg-gray-300 cursor-pointer">
                <img src={feedback} alt="Feedback" />
                <h2>Feedback</h2>
            </div>
        </aside>
    )
}