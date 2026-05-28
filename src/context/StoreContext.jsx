import { createContext, useEffect, useState } from "react"
import { food_list } from "../assets/assets"

export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {

    const [cartItems, setCartItems] = useState({})
    
    const addtoCart = (itemId) => {
        if(!cartItems[itemId]){
            setCartItems((prev) => ({...prev, [itemId]:1}))
            // console.log(cartItems)
        }else{
            setCartItems((prev) => ({...prev, [itemId]:prev[itemId] + 1}))
            // console.log(cartItems)
        }
    }

    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({...prev, [itemId]: prev[itemId] - 1}))
        // console.log(cartItems)  
    }


    const getTotalCartAmount = () => {
        let totalAmount = 0 
        for(const item in cartItems){
            console.log(item)
            if(cartItems[item] > 0){

                let itemInfo = food_list.find((product) => product._id === item)
                console.log(itemInfo)
                totalAmount += itemInfo.price * cartItems[item]
            }
        }
        return totalAmount
    }

    // useEffect(() => {
    //     console.log(cartItems)
    // }, [cartItems])

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addtoCart,
        removeFromCart,
        getTotalCartAmount
    }

    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}

        </StoreContext.Provider>
    )
}

export default StoreContextProvider
