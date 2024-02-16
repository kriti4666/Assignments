import axios from "axios";
import { API_NOTIFICATION_MESSAGE } from "../Constants/config";
import { SERVICE_URLS } from "../Constants/config";


const API_URL = "http://localhost:8080";

const axiosInstance = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    headers: {
        "Content-type": "application/json"
    }

})

// console.log(axiosInstance)

axiosInstance.interceptors.request.use(
    function (config) {
        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
)

axiosInstance.interceptors.response.use(
    function (res) {
        // stope global loader
        return processResponse(res)
    },
    function (error) {
        return Promise.reject(processError(error))
    }
)

const processResponse =  (res) => {
    if(res?.status === 200) {
        return {isSucess: true, data: res.data}
    }
    else{
        return{
            isFailure: true,
            status: res?.status,
            msg: res?.msg,
            code: res?.code
        }
    }
} 

const processError = (err) => {
    if(err.res){
        console.log(`error in response`, err.toJSON())
        return {
            isError: true,
            msg: API_NOTIFICATION_MESSAGE.responseFailure,
            code: err.res.status
        }

    }
    else if(err.req) {
        return {
            isError: true,
            msg: API_NOTIFICATION_MESSAGE.requestFailure,
            code: ""
        }
    }
    else{
        return {
            isError: true,
            msg: API_NOTIFICATION_MESSAGE.networkError,
            code: ""
        }
    }
}


const API = {};
for(const {key , value} of Object.entries(SERVICE_URLS)) {
    API[key] = (body, showUploadProgress, showDownloadProgress) => 
        axiosInstance ({
            method: value.method,
            url: value.url,
            data: body,
            responseType: value.responseType,
            onUploadProgress : function (progressEvent) {
                if(showUploadProgress) {
                    let percentageComplete = Math.random((progressEvent.loaded *100) /progressEvent.total)
                    showUploadProgress(percentageComplete)
                }
            },
            onDownloadProgress : function (progressEvent) {
                if(showDownloadProgress) {
                    let percentageComplete = Math.random((progressEvent.loaded *100) /progressEvent.total)
                    showUploadProgress(percentageComplete)
                }
            }
        })
        console.log(API[key], "hgjuhkj")
}



export {API};