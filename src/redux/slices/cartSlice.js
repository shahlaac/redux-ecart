import { createSlice } from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name:'cart',
    initialState:{
        cartItems : []
    },
    reducers:{
        //add to cart
        addToCart(state,action){
            let cartProduct = action.payload
            console.log(cartProduct);
            
            let existingCartProduct = state.cartItems.find((item)=>item.id == cartProduct.id)
            if(existingCartProduct){

                alert("product already exists in cart")
            }else{
                state.cartItems.push({...cartProduct,quantity:1,totalPrice:cartProduct.price})
                alert("product added to cart")
            }
            
        },
         //remove from cart
        removeFromCart(state,action){
            const productId = action.payload
            return {...state,cartItems:state.cartItems.filter((data)=> data.id !== productId )}
        },
        incrementCart(state,action){
            let product = action.payload
            console.log(product);
            let existingCartProduct = state.cartItems.find((item=>item.id == product.id))
            if(existingCartProduct){
                existingCartProduct.quantity += 1
                existingCartProduct.totalPrice = existingCartProduct.price*existingCartProduct.quantity 

                
            }
            
        },
        decrementCart(state,action){
            let product = action.payload
            console.log(product);
            let existingCartProduct = state.cartItems.find((item=>item.id == product.id))
            if(existingCartProduct && existingCartProduct.quantity>1){
                existingCartProduct.quantity -= 1
                existingCartProduct.totalPrice = existingCartProduct.price*existingCartProduct.quantity 

                
            }
            
        },
        clearCart(state){
            state.cartItems=[]
        }

    }
})

export const {addToCart,removeFromCart,incrementCart,decrementCart,clearCart} = cartSlice.actions
export default cartSlice.reducer