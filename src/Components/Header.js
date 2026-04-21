import logo from "../logo.svg";
import hamburgermenu from "../assets/images/hamburgermenu.svg";
import searchicon from "../assets/images/searchicon.svg";
import { useDispatch, useSelector } from "react-redux";
import { menuToggle } from "../Utils/menuSlice";
import { useEffect, useState } from "react";
import { YOUTUBE_SEARCH_API } from "../Utils/constants";
import { cacheResults, clickedSearchString } from "../Utils/SearchSlice";
import { useTheme } from "../Utils/ThemeContext";

export const Header = () => {
    const toggleDispatch = useDispatch();
    const menuToggleHandler = () => {
        toggleDispatch(menuToggle());
    }
    const [searchString, setSearchString] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const cacheRead = useSelector((store) => store.search);
    const cacheDispatch = useDispatch();
    const { isDark, toggleTheme } = useTheme();

    const callSearchSuggestions = async () => {
        const data = await fetch(YOUTUBE_SEARCH_API + searchString);
        const jsonData = await data.json();
        setSuggestions(jsonData[1]);
        cacheDispatch(cacheResults({ [searchString]: jsonData[1] }))
    }
    useEffect(() => {
        const timer = setTimeout(() => {
            if (cacheRead[searchString]) {
                setSuggestions(cacheRead[searchString]);
            } else {
                callSearchSuggestions();
            }
        }, 200);

        return () => {
            clearTimeout(timer);
        }

    }, [searchString])

    const addSearchStringDispatch = useDispatch();
    const addSearchHandler = (clickedString) => {
        addSearchStringDispatch(clickedSearchString(clickedString));
        setSearchString(clickedString);
    }

    return (
        <div className={`grid grid-cols-12 items-center px-5 py-2 shadow-md sticky top-0 z-50 transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>

            <div className="flex col-span-2 justify-start space-x-4">
                <img
                    className={`cursor-pointer px-3 py-3 rounded-full transition-colors duration-300 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-300'}`}
                    src={hamburgermenu}
                    alt="Hamburger Menu"
                    onClick={menuToggleHandler}
                    style={isDark ? { filter: 'invert(1)' } : {}}
                />
                <img src={logo} alt="Logo" style={isDark ? { filter: 'invert(1)' } : {}} />
            </div>

            <div className="flex items-center col-span-8 justify-center">
                <div className="relative w-full max-w-2xl">
                    <div className="flex">
                        <input
                            type="text"
                            className={`border w-full rounded-l-full px-4 py-2 focus:outline-none transition-colors duration-300 ${isDark
                                ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-400'
                                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500'
                            }`}
                            placeholder="Search"
                            value={searchString}
                            onChange={(e) => setSearchString(e.target.value)}
                            onFocus={() => setShowSuggestions(true)}
                            onBlur={() => setShowSuggestions(false)}
                        />
                        <button
                            type="button"
                            className={`border rounded-r-full px-4 py-2 transition-colors duration-300 ${isDark
                                ? 'border-gray-600 bg-gray-700 hover:bg-gray-600'
                                : 'border-gray-300 bg-gray-200 hover:bg-gray-300'
                            }`}
                        >
                            <img src={searchicon} alt="Search" style={isDark ? { filter: 'invert(1)' } : {}} />
                        </button>
                    </div>
                    {
                        (searchString && showSuggestions) && (
                            <div className={`absolute left-0 right-0 shadow-lg rounded-xl mt-2 border z-50 transition-colors duration-300 ${isDark
                                ? 'bg-gray-800 border-gray-600'
                                : 'bg-white border-gray-200'
                            }`}>
                                <ul>
                                    {suggestions.map((s) => (
                                        <li
                                            key={s}
                                            onMouseDown={() => addSearchHandler(s)}
                                            className={`px-4 py-2 cursor-pointer transition-colors duration-150 ${isDark
                                                ? 'hover:bg-gray-700 text-white'
                                                : 'hover:bg-gray-100 text-gray-900'
                                            }`}
                                        >
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )
                    }
                </div>
            </div>

            <div className="flex col-span-2 items-center justify-end space-x-3">
                {/* Theme Toggle Button */}
                <button
                    onClick={toggleTheme}
                    className={`relative inline-flex items-center w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${isDark ? 'bg-blue-600' : 'bg-gray-300'}`}
                    title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                    <span className={`inline-block w-5 h-5 transform rounded-full transition-transform duration-300 shadow-md flex items-center justify-center text-xs ${isDark ? 'translate-x-8 bg-white' : 'translate-x-1 bg-white'}`}>
                        {isDark ? '🌙' : '☀️'}
                    </span>
                </button>

                <p className={`cursor-pointer font-medium rounded-full px-4 py-2 border transition-colors duration-300 ${isDark
                    ? 'border-gray-500 bg-gray-700 text-white hover:bg-gray-600'
                    : 'border-gray-400 bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}>S</p>
            </div>

        </div>
    )
}
