export const Buttons = ({buttonObj}) => {

    return (
        <div className="">
            <button className="px-4 py-2 border border-gray-300 bg-gray-200 rounded-lg font-medium text-sm hover:bg-gray-300"> {buttonObj.name} </button>
        </div>
    )
}