import { apiClient } from "./api-client";



const getAddressesService = async () => {
    try{
        const request = await apiClient.get("/delivery/addresses/");
        if (request.status == 200){
            return request.data;
        }
    }
    catch{
        return [];
    }
}


export {getAddressesService};