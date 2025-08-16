import { Fragment } from "react"

const SearchBar = () => {
    return (
        <Fragment>
            <div className="flex justify-center text-rtl gap-x-4 mt-10">
                <input
                    type="text"
                    className="w-64 h-10 border-1 border-gray-200 rounded-xl p-2 outline-none focus:border-blue-500"
                    placeholder="اسم غذا"
                />
                <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-600 text-white">

                </button>
            </div>
        </Fragment>
    )
}

export default SearchBar;