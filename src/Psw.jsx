// import { useState } from "react"

// function Psw(){
//     const[p,setp]=useState('*****')

//     function Psw1(){
    
//     const pass=Math.random().toString(36).slice(2,7)
//     setp(pass)
        
//     }

//     return(<>
//     <h1>password here:{p}</h1>
//     <button onClick={Psw1}>Password</button>
//     </>)
// }
// export default Psw

import { useState } from "react"

function Psw() {
    const [p, setp] = useState('*****')

    function Psw1() {
        const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*_-!";
        let password = "";
        
        for (let i = 0; i < 8; i++) {        // 8 characters ka password
            const index = Math.floor(Math.random() * chars.length);
            password += chars[index];
        }

        setp(password);
    }

    return (
        <>
            <h1>Password here: {p}</h1>
            <button onClick={Psw1}>Generate Password</button>
        </>
    )
}

export default Psw
