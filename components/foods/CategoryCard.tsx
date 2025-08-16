import { CategoryProps } from "@/interfaces/foods";
import { Fragment } from "react"

const CategoryCard = ({category, isSelected, setSelectedCategory} : {category: CategoryProps, isSelected: boolean, setSelectedCategory: CallableFunction}) => {
    return(
        <Fragment>
            <div 
            onClick={()=> setSelectedCategory(category)}
            className="shrink-0 text-center rounded-xl w-20 h-24 cursor-pointer">
                <div>
                    <img 
                    src={category.image ?? "/images/empty.jpg"}
                    className={`w-20 h-20 rounded-xl p-2 ${isSelected ? "text-blue-800 border-none bg-blue-50" : ""}`}
                    />
                </div>
                <div className="">
                    <p className={`text-sm ${isSelected ? "text-blue-500 font-black" : ""}`}>{category.name}</p>
                </div>
            </div>
        </Fragment>
    )
}

export default CategoryCard;