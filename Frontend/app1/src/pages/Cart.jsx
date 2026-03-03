import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import config from '../services/config'
import { decrementQuantityAction, emptyCartAction, incrementQuantityAction } from '../slices/Cartslice'
import { placeOrder } from '../services/order'
import { toast } from 'react-toastify'

function Cart() {
    const { cartItems } = useSelector(state => state.cart)
    console.log(cartItems)
    const dispatch = useDispatch()

    const [total, setTotal] = useState(0)
    const [qty, setQty] = useState(0)
    useEffect(() => {
        let totalPrice = 0
        let quantity = 0
        for (const f of cartItems) {
            totalPrice += (parseFloat(f.price) * f.quantity)
            quantity += f.quantity
        }
        setTotal(totalPrice)
        setQty(quantity)
    }, [cartItems])

    const checkout = async () => {
        const result = await placeOrder(total, cartItems)
        if (result.status == 'success') {
            toast.success('Order Placed')
            dispatch(emptyCartAction())
        }
        else
            toast.error(result.error)
    }

    return cartItems.length != 0 ? <div>
        <div className='row'>
            <div className='col-8'>
                {cartItems.map(f => {
                    const imageURL = config.BASE_URL + '/foodimage/' + f.image
                    return <div className='d-flex m-3'>
                        <div>
                            <img src={imageURL} style={{ width: "120px", height: "100px" }} alt="" />
                        </div>
                        <div className='ms-3'>
                            <h6>{f.name}</h6>
                            <h6>Rs. {f.price}</h6>
                            <div className='d-flex'>
                                <button className='btn btn-outline-secondary' onClick={() => { dispatch(decrementQuantityAction(f.fid)) }}>-</button>
                                <div style={{ width: "30px", textAlign: "center", marginTop: "5px" }}>{f.quantity}</div>
                                 <button className='btn btn-outline-secondary' onClick={() => { dispatch(incrementQuantityAction(f.fid)) }} >+</button>
                            </div>
                        </div>
                    </div>
                })}
            </div>
            <div className='col-4'>
                <table className='table'>
                    <tbody>
                        <tr>
                            <th colSpan={2}>Bill Summary</th>
                        </tr>
                        <tr>
                            <td>#items</td>
                            <th>{cartItems.length}</th>
                        </tr>
                        <tr>
                            <td>#qty</td>
                            <th>{qty}</th>
                        </tr>
                        <tr>
                            <th>Total Bill</th>
                            <th>{total}</th>
                        </tr>
                    </tbody>
                </table>
                <button className="btn btn-primary" onClick={checkout}>Checkout</button>
            </div>
        </div>
    </div> : <div className='container mt-3'><h2>Your cart is empty :</h2></div>

}

export default Cart

