// import React, { useEffect, useState } from 'react'
// import { getFoods } from '../services/food'
// import config from '../services/config'

// function FoodList() {
//   const[foodItems,setFoodItems]=useState([])

//   useEffect(()=>{
//     getFoodItems()
//   },[])

//   const getFoodItems=async()=>{
//     const result= await getFoods()
//     if(result.status=='success'){
//         setFoodItems(result.data)
//     }else{
//         toast.error(result.error)
//     }
  
//   }


//   return (
//      <div className='container'>
//             <div className='row'>
//                 {foodItems.map(f => {
//                      const imageURL = config.BASE_URL + '/foodimage/' + f.image 
//                     return <div className='col'>
//                         <div className="card mt-3" style={{ width: "15rem" }}>
//                              <img src={imageURL} className="card-img-top" alt="..." /> 
//                             <div className="card-body">
//                                 <h5 className="card-title">{f.name}</h5>
//                                 <p className="card-text" style={{ height: "5rem" }}>{f.description}</p>
//                                 <div className='d-flex justify-content-between'>
//                                     <h5 className="card-title">{f.price}</h5>
//                                     <button className="btn btn-warning">Add to cart</button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                  })} 
//             </div>
//         </div >
    //  <table className='table table-striped'>
    //             <thead>
    //                 <tr>
    //                     <th>Name</th>
    //                     <th>Description</th>
    //                     <th>Price</th>
    //                     <th>Image</th>
    //                 </tr>
    //             </thead>
    //             <tbody>
    //                 {foodItems.map(f => {
    //                 const imageURL = config.BASE_URL + '/foodimage/' + f.image
    //                     return <tr>
    //                         <td>{f.name}</td>
    //                         <td>{f.description}</td>
    //                         <td>{f.price}</td>
    //                          <img src={imageURL}/>
    //                     </tr>
    //                 })}
    //             </tbody>
    //         </table>
   
//   )
// }

// export default FoodList
import React, { useEffect, useState } from 'react'
import { getFoods } from '../services/food'
import { toast } from 'react-toastify'
import config from '../services/config'
import FoodCard from '../components/FoodCard'

function FoodList() {
    const [foodItems, setFoodItems] = useState([])

    useEffect(() => {
        getFoodItems()
    }, [])

    const getFoodItems = async () => {
        const result = await getFoods()
        console.log(result.status)
        if (result.status == "success") {
            
            setFoodItems(result.data)
        }
        else
            console.log("here is erro of admins")
            toast.error(result.error)
    }

    return (
        <div className='container'>
            <div className='row'>
                {foodItems.map(f =>
                    <FoodCard fid={f.fid} name={f.name} description={f.description} price={f.price} image={f.image} />)}
            </div>
        </div >
    )
}

export default FoodList
