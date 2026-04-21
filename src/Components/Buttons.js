import { useTheme } from "../Utils/ThemeContext";

export const Buttons = ({ buttonObj }) => {
    const { isDark } = useTheme();

    return (
        <div>
            <button className={`px-4 py-2 border rounded-lg font-medium text-sm transition-colors duration-300 ${isDark
                ? 'border-gray-600 bg-gray-700 text-white hover:bg-gray-600'
                : 'border-gray-300 bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}>
                {buttonObj.name}
            </button>
        </div>
    )
}
