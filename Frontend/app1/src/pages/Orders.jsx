import React, { useEffect, useState } from 'react'
import { getUserOrders, updateStatus } from '../services/order'
import { toast } from 'react-toastify'

function Orders() {
    const [orders, setOrders] = useState([])
    const [status, setStatus] = useState('')

    useEffect(() => {
        getOrders()
    }, [])

    const getOrders = async () => {
        const result = await getUserOrders()
        if (result.status == 'success') {
            setOrders(result.data)
        }
    }
    return (
        <div className='container'>
            <table className='table'>
                <thead>
                    <tr>
                        <th>#oid</th>
                        <th>#odate</th>
                        <th>#total_amount</th>
                        <th>#status</th>
                        <th>#change status</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(o => {
                        return <tr>
                            <td>{o.oid}</td>
                            <td>{o.odate}</td>
                            <td>{o.total_amount}</td>
                            <td>{o.status}</td>
                            <td>
                                <select onChange={e => {
                                    console.log(e.target.value)
                                    setStatus(e.target.value)
                                }}>
                                    <option disabled>SELECT</option>
                                    <option>PENDING</option>
                                    <option>PROCESSING</option>
                                    <option>DELIVERED</option>
                                    <option>CANCELLED</option>
                                </select>
                                <button className='btn btn-primary btn-sm ms-3' onClick={async () => {
                                    console.log(status)
                                    const result = await updateStatus(o.oid, status)
                                    if (result.status == 'success') {
                                        toast.success('Order Status Updated')
                                        getOrders()
                                    }
                                    else
                                        toast.error(result.error)
                                }}>update</button>
                            </td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default Orders
