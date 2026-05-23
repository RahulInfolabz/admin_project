import axios from "axios";
import CheckToken from "./CheckToken";
import Logout from "./Logout";

let api = axios.create({ baseURL: "https://back-project-3nry.onrender.com" })

api.interceptors.request.use((config) => {
    let token = CheckToken();
    if (token) {
        config.headers["Authorization"] = "bearer " + token;
    }
    return config;
})


api.interceptors.response.use(
    res => res,
    err => {
        if (err.response.status == 401 || err.response.status == 403) {
            Logout();
        }
    }
)


export default api;