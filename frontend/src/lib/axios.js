import axios from "axios"

export const axiosInstance = axios.create({

    baseURL:"http://localhost:5001/api",
    withCredentials: true,   //this is how we send the cookie in every single request
}) 