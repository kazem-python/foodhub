import BasketItemCard from "@/components/foods/BasketItemCard";
import { BasketItemProps } from "@/interfaces/foods";
import { getBasketService } from "@/services/foods";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react"

const Basket = () => {
    const [basketItems, setBasketItems] = useState<BasketItemProps[]>([]);
    const getBasket = async () => {
        setBasketItems(await getBasketService());
    }
    useEffect(() => { getBasket() }, [])
    return (
        <Fragment>
            <div className="mt-10">
                <div className="text-center m-5">
                    <h1 className="text-rtl text-lg text-blue-600 font-black">
                        <i className="fi fi-sr-basket-shopping-simple ml-2" />
                        <span>سبد خرید من</span>
                    </h1>
                </div>
                <button className=""></button>
                <div className="text-center mt-10">
                    {basketItems.map(basketItem => <BasketItemCard basketItem={basketItem} />)}
                </div>
            </div>
            <div className="flex justify-between items-center fixed bottom-0 left-0 w-full bg-gray-50 p-4">
                <div>
                    <Link href="/user/card">
                        <button className="w-48 h-10 bg-blue-600 text-white rounded-xl text-rtl cursor-pointer">
                            <i className="fi fi-sr-shop ml-2" />
                            <span>ادامه خرید</span>
                        </button>
                    </Link>
                </div>
                <div className="text-rtl text-sm">
                    <p>
                        <span className="farsi text-blue-600">{(3400000).toLocaleString()}</span>&nbsp;
                        <span>تومان</span>
                    </p>
                </div>
            </div>
        </Fragment>
    )
}

export default Basket;