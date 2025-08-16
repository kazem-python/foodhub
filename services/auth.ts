import { apiClient } from "./api-client"

const loginService = async (phone: string, password: string) => {
    try {
        const request = await apiClient.post("/users/login/", { phone, password });
        if (request.status == 200) {
            return true;
        }
    }
    catch {
        return false;
    }
}

const getUserService = async (setUser: CallableFunction) => {
    try {
        const request = await apiClient.get("/users/get-user/");
        if (request.status) {
            setUser(request.data);
        }
    }
    catch {

    }
}

export { loginService, getUserService };
