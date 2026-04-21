import home from "../assets/images/homeicon.svg";
import setting from "../assets/images/settings.svg";
import help from "../assets/images/helpicon.svg";
import feedback from "../assets/images/feedback.svg";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useTheme } from "../Utils/ThemeContext";

export const Sidebar = () => {
    const showSidebar = useSelector((store) => store.menu.isMenuOpen);
    const { isDark } = useTheme();

    if (!showSidebar) return null;

    return (
        <aside className={`w-56 h-screen p-4 space-y-4 shadow-md transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
            <div className={`flex items-center space-x-3 p-2 rounded-lg cursor-pointer transition-colors duration-150 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}>
                <img src={home} alt="Home" style={isDark ? { filter: 'invert(1)' } : {}} />
                <h2><Link to="/" className={isDark ? 'text-white' : 'text-gray-900'}>Home</Link></h2>
            </div>
            <div className={`flex items-center space-x-3 p-2 rounded-lg cursor-pointer transition-colors duration-150 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}>
                <img src={setting} alt="Settings" style={isDark ? { filter: 'invert(1)' } : {}} />
                <h2>Settings</h2>
            </div>
            <div className={`flex items-center space-x-3 p-2 rounded-lg cursor-pointer transition-colors duration-150 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}>
                <img src={help} alt="Help" style={isDark ? { filter: 'invert(1)' } : {}} />
                <h2>Help</h2>
            </div>
            <div className={`flex items-center p-2 space-x-3 rounded-lg cursor-pointer transition-colors duration-150 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}>
                <img src={feedback} alt="Feedback" style={isDark ? { filter: 'invert(1)' } : {}} />
                <h2>Feedback</h2>
            </div>
        </aside>
    )
}
