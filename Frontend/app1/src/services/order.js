import axios from "axios";
import config from "./config";
import { toast } from "react-toastify/unstyled";

export async function placeOrder(total_amount, foodItems) {
    const url = config.BASE_URL + '/customer/order'
    const headers = {
        token: window.sessionStorage.getItem('token')
    }
    const body = {
        total_amount,
        foodItems
    }
    try {
        const response = await axios.post(url, body, { headers })
        return response.data
    } catch (error) {
        toast.error(error)
    }
}

export async function getUserOrders() {
    const url = config.BASE_URL + '/customer/order'
    const headers = {
        token: window.sessionStorage.getItem('token')
    }
    try {
        const response = await axios.get(url, { headers })
        return response.data
    } catch (error) {
        toast.error(error)
    }
}

export async function updateStatus(oid, status) {
    const url = config.BASE_URL + '/customer/order'
    const headers = {
        token: window.sessionStorage.getItem('token')
    }
    const body = {
        oid,
        status
    }
    try {
        const response = await axios.put(url, body, { headers })
        return response.data
    } catch (error) {
        toast.error(error)
    }
}