import logo from "../logo.svg";
import hamburgermenu from "../assets/images/hamburgermenu.svg";
import searchicon from "../assets/images/searchicon.svg";
import { useDispatch, useSelector } from "react-redux";
import { menuToggle } from "../Utils/menuSlice";
import { useEffect, useState } from "react";
import { YOUTUBE_SEARCH_API } from "../Utils/constants";
import { cacheResults, clickedSearchString } from "../Utils/SearchSlice";

export const Header = () => {
    const toggleDispatch = useDispatch();
    const menuToggleHandler = () => {
        toggleDispatch(menuToggle());
    }
    // we have to bind our search input field with our state variable
    const [searchString, setSearchString] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const cacheRead = useSelector((store) => store.search); //susbscribing to the search portion of the store to read cache 
    const cacheDispatch = useDispatch(); // now updating cache to the store
    const callSearchSuggestions = async () => {
        // console.log('search suggestions', searchString);
        const data = await fetch(YOUTUBE_SEARCH_API + searchString);
        const jsonData = await data.json();
        setSuggestions(jsonData[1]);
        cacheDispatch(cacheResults({ [searchString]: jsonData[1] }))
        // const searchedString = useSelector((store) => store.search.searchedString); 
        // console.log('this is api json', jsonData[1]);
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
        // console.log('this is what user clicked', clickedString);
        addSearchStringDispatch(clickedSearchString(clickedString));
        setSearchString(clickedString);
    }
    return (
        <div className="grid grid-cols-12 items-center px-5 py-2 shadow-md bg-white sticky top-0 z-50">

            <div className="flex col-span-2 justify-start space-x-4">
                <img
                    className="cursor-pointer hover:bg-gray-300 px-3 py-3 rounded-full"
                    src={hamburgermenu}
                    alt="Hamburger Menu"
                    onClick={menuToggleHandler}
                />
                <img src={logo} alt="Logo" />
            </div>

            <div className="flex items-center col-span-8 justify-center">
                <div className="relative w-full max-w-2xl">
                    <div className="flex">
                        <input
                            type="text"
                            className="border border-gray-300 w-full rounded-l-full px-4 py-2 focus:outline-none focus:ring-blue-500"
                            placeholder="Search"
                            value={searchString}
                            onChange={(e) => setSearchString(e.target.value)}
                            onFocus={() => setShowSuggestions(true)}
                            onBlur={() => setShowSuggestions(false)}
                        />
                        <button
                            type="button"
                            className="border border-gray-300 bg-gray-200 rounded-r-full px-4 py-2"
                        >
                            <img src={searchicon} alt="Search" />
                        </button>
                    </div>
                    {
                        (searchString && showSuggestions) && <div className="absolute left-0 right-0 bg-white shadow-lg rounded-xl mt-2 border border-gray-200 z-50">
                            <ul>
                                {suggestions.map((s) => <li key={s} onMouseDown={() => addSearchHandler(s)} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                    {s}
                                </li>
                                )}
                            </ul>

                        </div>
                    }
                </div>
            </div>

            <div className="flex col-span-2 items-center justify-end">
                <p className="cursor-pointer font-medium rounded-full px-4 py-2 border border-gray-400 bg-gray-100">S</p>
            </div>

        </div>

    )
}