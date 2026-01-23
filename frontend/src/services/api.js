import axios from "axios";

const API = axios.create({
    baseURL:"http://localhost:8080/api"
})

API.interceptors.request.use(
    (config)=>{
        if(config.url.startsWith("/admin")){
            const adminToken = localStorage.getItem("adminToken");
            if(adminToken){
                config.headers.Authorization= `Bearer ${adminToken}`;
            }
        }else{
            const token = localStorage.getItem("token");
            if(token){
                config.headers.Authorization = `Bearer ${token} `
            }
        };
        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }
);

export default API;