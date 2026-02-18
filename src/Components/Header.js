import logo from "../logo.svg";
import hamburgermenu from "../assets/images/hamburgermenu.svg";
import searchicon from "../assets/images/searchicon.svg";
import { useDispatch } from "react-redux";
import { menuToggle } from "../Utils/menuSlice";

export const Header = () => {
    const toggleDispatch = useDispatch();
    const menuToggleHandler = () => {
        toggleDispatch(menuToggle());
    }
    return (
        <div className="flex items-center justify-between px-5 py-2 shadow-md bg-white sticky top-0 z-50">
            <div className="flex justify-center space-x-4">
                <img className="cursor-pointer hover:bg-gray-300 px-3 py-3 rounded-full" src={hamburgermenu} alt="Hamburger Menu"
                    onClick={menuToggleHandler} />
                <img className="" src={logo} alt="Logo" />
            </div>
            <div className="flex items-center w-1/2 max-w-2xl">
                <input type="text" className="border border-gray-300 w-full rounded-l-full px-4 py-2 focus:outline-none focus:ring-blue-500" placeholder="Search" />
                <button type="button" className="border border-gray-300 bg-gray-200 rounded-r-full px-4 py-2"> <img src={searchicon} alt="Search" /> </button>
            </div>
            <div className="flex items-center space-x-4 rounded-full px-4 py-2 border border-gray-400 bg-gray-100">
                <p className="cursor-pointer font-medium">S</p>
            </div>
        </div>
    )
}