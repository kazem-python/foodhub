import { apiClient } from "./api-client";


const getFoodsService = async () => {
    try{
        const request = await apiClient.get("/foods/foods/");
        if (request.status == 200){
            return request.data;
        }
    }
    catch{
        return [];
    }
}

const getCategoriesService = async () => {
    try{
        const request = await apiClient.get("/foods/categories/");
        if (request.status == 200){
            return request.data;
        }
    }
    catch{
        return [];
    }
}


const addToBasketService = async (foodId: number, count: number) => {
    try{
        const request = await apiClient.post(`/foods/foods/${foodId}/add-to-basket/`, {count});
        if (request.status == 200){
            return true;
        }
    }
    catch{
        return false;
    }
}


const getBasketService = async() => {
    try{
        const request = await apiClient.get("/foods/get-basket/");
        if (request.status == 200){
            return request.data;
        }
    }
    catch{
        return [];
    }
}

export {getCategoriesService, getFoodsService, addToBasketService, getBasketService};