import { useState } from 'react'
import {CartStore} from '../context/SideContext'


export let ContextProvider = ({children})=>{
    const[cartItems, setCartItems] = useState([])

    return(
 <CartStore.Provider value={{cartItems,setCartItems}}>
        {children}
    </CartStore.Provider>
    )
   
}