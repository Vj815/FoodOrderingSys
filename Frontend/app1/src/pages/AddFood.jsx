import React, { useState } from 'react'
import { addFoodItem } from '../services/food'
import { toast } from 'react-toastify'

function AddFood() {

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState(0)
    const [image, setImage] = useState(null)

    const addFood = async () => {
        const result = await addFoodItem(name, description, price, image)
        if (result.status == 'success')
            toast.success('Food Item Added')
    }

    return (
        <div className='container w-75'>
            <div className="mb-3 mt-3">
                <label for="inputName" className="form-label">Food Item Name</label>
                <input type="text" className="form-control" id="inputName" onChange={e => setName(e.target.value)} />
            </div>
            <div className="mb-3">
                <label for="inputDesc" className="form-label">Description</label>
                <textarea type="text" className="form-control" id="inputDesc" onChange={e => setDescription(e.target.value)} />
            </div>
            <div className="mb-3">
                <label for="inputPrice" className="form-label">Price</label>
                <input type="number" className="form-control" id="inputPrice" onChange={e => setPrice(e.target.value)} />
            </div>
            <div className="mb-3">
                <label for="inputImage" className="form-label">Food Image</label>
                <input type="file" className="form-control" id="inputImage" onChange={e => setImage(e.target.files[0])} />
            </div>
            <button className='btn btn-primary' onClick={addFood}>Add Food Item</button>
        </div>
    )
}

export default AddFood
