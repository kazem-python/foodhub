import { FoodProps } from "@/interfaces/foods";
import { Fragment, useEffect, useState } from "react"
import Counter from "../shared/Counter";
import { addToBasketService } from "@/services/foods";

const FoodCard = ({ food }: { food: FoodProps }) => {
    const [count, setCount] = useState(0);
    const [counterChanged, setCounterChanged] = useState(false);
    const addToBasket = async () => {
        await addToBasketService(food.id, count);
    }
    useEffect(() => {
        if (!counterChanged) {
            setCounterChanged(true);
            return;
        }

        const timeout = setTimeout(() => {
            addToBasket();
        }, 500);

        return () => clearTimeout(timeout);
    }, [count]);
    return (
        <Fragment>
            <div className="sm:w-[400px] w-[90%] text-rtl rounded-xl border-1 border-gray-200 m-auto mt-4 p-2">
                <div className="flex">
                    <div className="shrink-0">
                        <img
                            loading="lazy"
                            className="w-24 h-24 rounded-xl p-2"
                            src={food.image ?? "/images/empty.jpg"} />
                    </div>
                    <div className="p-2">
                        <div>
                            <p className="text-blue-500 font-black">{food.name}</p>
                            <p className="text-sm text-gray-600 leading-6 pt-2 mt-2">{food.description.length <= 68 ? food.description : food.description.slice(0, 69) + ".."}</p>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-between mt-5">
                    <div>
                        <p className="text-rtl">
                            <span className="farsi text-blue-500">{food.final_price.toLocaleString()}</span>&nbsp;
                            <span className="">تومان</span>
                        </p>
                        {food.off_percent ?
                            <p className="text-sm text-gray-500 mt-2">
                                <span className="farsi line-through">{food.price.toLocaleString()}</span>&nbsp;
                                <span>تومان</span>&nbsp;
                                <span className="badge bg-blue-500 rounded-box border-none text-white farsi">
                                    <span>%</span>
                                    {food.off_percent}
                                </span>
                            </p> : ""}
                    </div>
                    {count ?
                        <Counter count={count} setCount={setCount} max={food.offer_limit} /> :
                        <button
                            onClick={() => setCount(1)}
                            className="w-40 h-10 bg-white text-blue-600 rounded-xl border-1 border-blue-600 cursor-pointer m-2">
                            <i className="fi fi-sr-plus ml-2" />
                            <span>افزودن</span>
                        </button>}
                </div>
            </div>
        </Fragment>
    )
}


export default FoodCard;