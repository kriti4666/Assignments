// API_NOTIFICATION_MESSAGE

export const API_NOTIFICATION_MESSAGE = {
    loading : {
        title: "loading...",
        message: "Data is being loaded sucessfully"
    },
    success: {
        title: "Success",
        message: 'Data loaded successfully'
    },
    responseFailure: {
        title: "Error",
        message: "An error occured while fetching the response from the server. Please try again"
    },
    requestFailure : {
        title: 'Error',
        message: 'An error occured while parsing request data'
    },
    networkError : {
        title: "Error",
        message : "An error occured while loading the Data. please check your network"
    }
}

export const SERVICE_URLS = {
    userSignup : {url:'/signup', methode: 'POST'}
}