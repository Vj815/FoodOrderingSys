import React, { useContext, useState } from 'react'
import { loginUser } from '../services/user'
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router';
import { UserContext } from '../App';


function Login() {
    const {user, setUser}= useContext(UserContext)
    const navigate=useNavigate()
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')

   
    const signin= async ()=>{
        console.log(email)
        console.log(password)
        try{
            const result = await loginUser(email, password)
            console.log(result)
            if (result.status == 'success') {
                window.sessionStorage.setItem('token', result.data.token)
                setUser({
                    name: result.data.name,
                    email: result.data.email,
                    mobile: result.data.mobile,
                    role: result.data.role
                })
                  if (result.data.role === 'customer') {
                navigate('/home/food-list')
            } else {
                navigate('/admin/dashboard')
            }
                toast.success('Login Successful')
               

                
            }
            else{
                toast.error(result.error)
            }

        }catch(ex){
            console.log(ex)
        //     return { 
        //     status: 'error', 
        //     error: ex.response?.data?.error || 'Server is unreachable' 
        // }
        }

    }
  return (
    <>
     
         <div className='container w-50'>
            <div className="mb-3 mt-3">
                <label for="inputEmail" className="form-label">Email address</label>
                <input type="email" className="form-control" id="inputEmail" placeholder="name@example.com" onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className='mb-3'>
                <label for="inputPassword" className="form-label">Password</label>
                <input type="password" id="inputPassword" className="form-control" placeholder='password' onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className='mb-3'>
                <button className='btn btn-success' onClick={signin}>Signin</button>
            </div>
            <div>
                <label> Don't have an account ?</label>
                
                <Link to='/register'>Click here</Link>

            </div>
        </div>
    
    </>
    
  )
}

export default Login
