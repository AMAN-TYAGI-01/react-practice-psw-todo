import { useState } from "react"

function Home(){
    const[frm,setfrm]=useState({
        name:"",
        age:"",
        city:""
        
    })
    function insertdata(e){
        const{name,value}=e.target

        setfrm({...frm,[name]:value})
    }
    function datasubmit(e){
        localStorage.setItem("frm",JSON.stringify(frm))
        alert("data store in local storage !!")
    }
    
    return(<>
    <h1>welcome to home page</h1>
    <form onSubmit={datasubmit} >
        Name: <input type="text" name="name" value={frm.name} onChange={insertdata} />
        Age: <input type="number" name="age" value={frm.age} onChange={insertdata} />
        City: <input type="text" name="city" value={frm.city} onChange={insertdata} />
        <input type="submit" value="save"/>


    </form>
    </>)
}
export default Home