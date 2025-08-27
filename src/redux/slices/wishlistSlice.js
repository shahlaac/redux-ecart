import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name:'wishlist',
    initialState:{
        items:[]

    },
    reducers:{
        //add to wishlist
        addToWishlist(state,action){
            //data come from action payload
            let product = action.payload
            let existingProduct = state.items.find((item=>item.id == product.id))
            if(existingProduct){
                alert("product already exists")
            }else{
                state.items.push(product)
                alert("product added to wishlist")
            }
        },
        //remove from wishlist
        removeFromWishlist(state,action){
            const productId = action.payload
            return {...state,items:state.items.filter((data)=> data.id !== productId )}
        }
            

    }
})

export const {addToWishlist,removeFromWishlist} = wishlistSlice.actions
export default wishlistSlice.reducer