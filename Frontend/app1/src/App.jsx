import { createContext, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import FoodList from './pages/FoodList'
import Login from './pages/Login'
import Register from './pages/Register'
import { ToastContainer } from 'react-toastify'
import AdminDashboard from './pages/AdminDashboard'

import AddFood from './pages/AddFood'

export const UserContext = createContext()
function App() {
  const [user, setUser] = useState(null)
  return (
    <>
      <UserContext.Provider value={{ user, setUser }}>
        <Routes>
          <Route path='*' element={<Login />} />
          <Route path='/register' element={<Register />} />
            {/* <Route path='/addfood' element={<AddFood />} /> */}
             {/* <Route path='/addfood' element={user && user.role === "admin" ? <AddFood /> : <Navigate to='/' />}  */}
             <Route
  path="/admin/dashboard"
  element={user && user.role === "admin" ? <AdminDashboard /> : <Navigate to="/" />}
/>
     
             

          <Route path='/home' element={ user && user.role === "customer" ? <Home /> : <Navigate to='/' />} >
            <Route path='profile' element={<Profile />} />
            <Route path='cart' element={<Cart />} />
            <Route path='orders' element={<Orders />} />
            <Route path='food-list' element={<FoodList />} />
            <Route path='addfood' element={<AddFood />} />
            <Route path='profile' element={<Profile />} />
          </Route>

        </Routes>
      </UserContext.Provider>
      <ToastContainer />
    </>
  )
}

export default App
