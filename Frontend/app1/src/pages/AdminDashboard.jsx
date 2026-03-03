import React, { useEffect, useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"

function AdminDashboard() {

  const token = sessionStorage.getItem("token")

  const [foods, setFoods] = useState([])
  const [users, setUsers] = useState([])

  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState(null)

  const headers = {
    token: token
  }

  // ---------------- FETCH DATA ----------------

  const getFoods = async () => {
    const res = await axios.get("http://localhost:4000/admin/food", { headers })
    if (res.data.status === "success") {
      setFoods(res.data.data)
    }
  }

  const getUsers = async () => {
    const res = await axios.get("http://localhost:4000/admin/users", { headers })
    if (res.data.status === "success") {
      setUsers(res.data.data)
    }
  }

  useEffect(() => {
    getFoods()
    getUsers()
  }, [])

  // ---------------- ADD FOOD ----------------

  const addFood = async () => {
    const formData = new FormData()
    formData.append("name", name)
    formData.append("price", price)
    formData.append("description", description)
    formData.append("image", image)

    const res = await axios.post(
      "http://localhost:4000/admin/food",
      formData,
      { headers }
    )

    if (res.data.status === "success") {
      toast.success("Food Added")
      getFoods()
    } else {
      toast.error(res.data.error)
    }
  }

  // ---------------- DELETE FOOD ----------------

  const deleteFood = async (fid) => {
    await axios.delete(`http://localhost:4000/admin/food/${fid}`, { headers })
    toast.success("Food Deleted")
    getFoods()
  }

  // ---------------- UPDATE FOOD ----------------

  const updateFood = async (fid) => {

  const formData = new FormData()
  formData.append("name", name)
  formData.append("price", price)
  formData.append("description", description)

  if (image) {
    formData.append("image", image)
  }

  const res = await axios.put(
    `http://localhost:4000/admin/food/${fid}`,
    formData,
    {
      headers: {
        token: sessionStorage.getItem("token")
      }
    }
  )

  if (res.data.status === "success") {
    toast.success("Food Updated")
    getFoods()
  } else {
    toast.error(res.data.error)
  }
}

  // ---------------- DELETE USER ----------------

  const deleteUser = async (uid) => {
    await axios.delete(`http://localhost:4000/admin/users/${uid}`, { headers })
    toast.success("User Deleted")
    getUsers()
  }

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      {/* Add Food Section */}
      <h4 className="mt-4">Add Food</h4>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <input placeholder="Description" onChange={(e) => setDescription(e.target.value)} />
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      <button className="btn btn-success mt-2" onClick={addFood}>
        Add Food
      </button>

      {/* Food List */}
      <h4 className="mt-4">Food Items</h4>
      {foods.map((food) => (
        <div key={food.fid} className="border p-2 mb-2">
          {food.name} - ₹{food.price}
          <button className="btn btn-warning mx-2" onClick={() => updateFood(food.fid)}>
            Update
          </button>
          <button className="btn btn-danger" onClick={() => deleteFood(food.fid)}>
            Delete
          </button>
        </div>
      ))}

      {/* User List */}
      {/* <h4 className="mt-4">Users</h4>
      {users.map((user) => (
        <div key={user.uid} className="border p-2 mb-2">
          {user.name} - {user.email}
          <button className="btn btn-danger mx-2" onClick={() => deleteUser(user.uid)}>
            Delete
          </button>
        </div>
      ))} */}
    </div>
  )
}

export default AdminDashboard