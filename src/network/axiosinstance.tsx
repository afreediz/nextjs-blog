import axios from "axios";

const API = axios.create({
    baseURL:process.env.BACKED_URL,
    timeout: 10_000,
    withCredentials: false // true for cookies
})

API.interceptors.request.use((req)=>{
    if(localStorage.getItem('token')){
        req.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
    }
    return req
})

export default API