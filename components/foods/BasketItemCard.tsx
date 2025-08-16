import { BasketItemProps } from "@/interfaces/foods";
import { Fragment, useState, useEffect } from "react";
import Counter from "../shared/Counter";
import { addToBasketService } from "@/services/foods";

const BasketItemCard = ({ basketItem }: { basketItem: BasketItemProps }) => {
    const [count, setCount] = useState(basketItem.count);
    const [counterChanged, setCounterChanged] = useState(false);
    const addToBasket = async () => {
        await addToBasketService(basketItem.food.id, count);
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
            <div className="flex justify-between items-center text-rtl w-[90%] rounded-xl border-1 border-gray-200  m-auto mt-4 p-2">
                <div className="text-right">
                    <div className="text-rtl">
                        <p className="">
                            <i className="fi fi-sr-room-service text-blue-600 ml-2"/>
                            <span className="text-blue-600 font-black">{basketItem.food.name}</span>
                        </p>
                    </div>
                    <div className="text-sm text-right">
                        <p className="mt-4">
                            <span className="farsi text-blue-600">{(count * basketItem.food.final_price).toLocaleString()}</span>&nbsp;
                            <span>تومان</span>
                        </p>
                    </div>
                </div>
                <div>
                    <Counter count={count} setCount={setCount} max={basketItem.food.offer_limit} />
                </div>
            </div>
        </Fragment>
    )
}

export default BasketItemCard;