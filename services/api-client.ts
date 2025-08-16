import axios from "axios";


const apiDomain = "http://192.168.163.76:8000";

const apiClient = axios.create({
    baseURL: apiDomain,
    withCredentials: true,
});


export {apiClient, apiDomain};