import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { getProfile, updateUser } from "../services/user"



function Profile() {
const[name,setName]=useState('user name')
const[email,setEmail]=useState('user email')
const[mobile,setMobile]=useState('+91')

useEffect(()=>{
  getUserProfile()

},[])

const getUserProfile= async ()=>{
  try{
    const result=await getProfile()
    if(result.status=='success'){
    const user=result.data
    setName(user.name)
    setEmail(user.email)
    setMobile(user.mobile)
  }
  else{
    toast.error(result.error)
  }
}catch(ex){
  console.log(ex)

}


}


const updateUserProfile=async()=>{

  
  const result=await updateUser(mobile)
  console.log('result')
  console.log(result)
    if(result.status=='success'){
      toast.success('mobile Updated successfully')
    }
    else{
      toast.error(result.error)
    }
     
  
}

  return (
      <div className='container w-75'>
            <div className='row'>
                <div className='col mt-3 mb-3'>
                    <input className="form-control" value={name}  onChange={(e)=>setName(e.target.value)} />
                </div>
                <div className='col mt-3 mb-3'>
                    <input className="form-control" value={email}   onChange={(e)=>setEmail(e.target.value)}  />
                </div>
            </div>
            <div className='mb-3'>
                <input className="form-control" value={mobile} onChange={(e)=>setMobile(e.target.value)} />
            </div>
            <button className='btn btn-danger'  onClick={updateUserProfile}>Update</button>
        </div>
  )

}

export default Profile
