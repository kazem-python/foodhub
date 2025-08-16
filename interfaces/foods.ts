interface FoodProps{
    id: number,
    name: string,
    image?: string,
    price: number,
    description: string,
    off_percent: number,
    final_price: number,
    offer_limit: number,
    category: number,
    restaurant: number,
}

interface CategoryProps{
    id: number,
    name: string,
    image?: string,
}

interface BasketItemProps{
    id: number,
    food: FoodProps,
    count: number,
}


export type {FoodProps, CategoryProps, BasketItemProps};