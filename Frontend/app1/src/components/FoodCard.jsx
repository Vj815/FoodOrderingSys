import React from 'react'
import config from '../services/config'
import { useDispatch } from 'react-redux'
import { addToCartAction } from '../slices/Cartslice'

function FoodCard({ fid, name, description, price, image }) {
    const f = { fid, name, description, price, image, quantity: 1 }
    const dispatch = useDispatch()
    const imageURL = config.BASE_URL + '/foodimage/' + f.image

    const addToCart = (foodItem) => {
        dispatch(addToCartAction(foodItem))
    }

    return (
        <div className='col'>
            <div className="card mt-3" style={{ width: "15rem" }}>
                {/* <img src={imageURL} className="card-img-top" alt="..." /> */}
                <img src={imageURL} className="card-img-top"style={{ height: "200px", objectFit: "cover" }}alt="food"
/>
                <div className="card-body">
                    <h5 className="card-title">{f.name}</h5>
                    <p className="card-text" style={{ height: "5rem" }}>{f.description}</p>
                    <div className='d-flex justify-content-between'>
                        <h5 className="card-title">{f.price}</h5>
                        <button className="btn btn-warning" onClick={() => addToCart(f)}>Add to cart</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FoodCard
