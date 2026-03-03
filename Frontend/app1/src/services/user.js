import axios from 'axios';
import { toast } from "react-toastify";
import config from './config';


// const BASE_URL = 'http://localhost:4000'  // your backend URL

// export async function loginUser(email, password) {
//     try {
//         const response = await axios.post(`${BASE_URL}/user/signin`, { email, password })
//         return response.data
//     } catch (error) {
//         console.error('Error connecting to backend:', error)
//         return { status: 'error', error: error.message || error }
//     }
// }

export  async function loginUser(email,password){
    try{
        
        const url=config.BASE_URL+  '/user/signin'
        const userbody={email,password}
        const response= await axios.post(url,userbody)
        return response.data
    }catch(ex){   
        toast.error(ex)
        
        
    }
}

export async function registerUser(name,email,password,mobile){
    try{
        const url=config.BASE_URL + '/user/signup'
        const body={name,email,password,mobile}
        const response=await axios.post(url,body)
        return response.data

    }catch(ex){
        toast.error(ex)
    }

}


export async function getProfile(){
    try{
        const url=config.BASE_URL + '/user/profile'
        const headers={
            token:window.sessionStorage.getItem('token')
        }
        const response= await axios.get(url,{headers})
        return response.data

    }catch(error){
        toast.error(error)
    }

}

export async function updateUser(mobile){
    try{
        const userbody={mobile}
        const url=config.BASE_URL +'/user/updateMobile'
        const headers={
            token:window.sessionStorage.getItem('token')
        }
        const response=await axios.put(url,userbody,{headers})
        console.log('response')
        console.log(response)
        return response.data


    }catch(error){
        toast.error(error)
    }
   
}
