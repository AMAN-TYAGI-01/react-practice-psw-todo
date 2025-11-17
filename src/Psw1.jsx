import { useState } from "react"
function Psw1(){
    const[ps,setps]=useState("****")
    function psw2(){
        const chars='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890'
        let password=""
        for (let i=0; i<8; i++){
            const psss=Math.floor(Math.random()*chars.length)
            password +=chars[psss];

        }
        setps(password)
    }
    return(<>
    <h1>password here:{ps}</h1>
    <button onClick={psw2}>show psw</button>
    
    </>)
}
export default Psw1