import { createSlice } from "@reduxjs/toolkit";

const Cartslice = createSlice({
    name: 'cart-slice',
    initialState: {
        cartItems: []
    },
    reducers: {
        addToCartAction: (state, { payload }) => {
            // check for it the item exists already inside the cart
            const index = state.cartItems.findIndex((f) => f.fid == payload.fid)
            if (index == -1) {
                state.cartItems.push(payload)
            }
        },
        incrementQuantityAction: (state, { payload }) => {
            const index = state.cartItems.findIndex((f) => f.fid == payload)
            state.cartItems[index].quantity += 1
        },
        decrementQuantityAction: (state, { payload }) => {
            const index = state.cartItems.findIndex((f) => f.fid == payload)
            if (state.cartItems[index].quantity == 1)
                state.cartItems.splice(index, 1)
            else
                state.cartItems[index].quantity -= 1
        },
        emptyCartAction: (state) => {
            state.cartItems = []
        }

    }
})

export default Cartslice
export const { addToCartAction, incrementQuantityAction, decrementQuantityAction, emptyCartAction } = Cartslice.actions 