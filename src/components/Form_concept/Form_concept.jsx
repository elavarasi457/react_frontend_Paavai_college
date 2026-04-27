import { useState } from "react";


function Form_concept() {
const [value,setvalue]=useState([]);
    async function process(e)
    {
            e.preventDefault();
            
          await fetch("http://localhost:5678/setdata",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({name:e.target[0].value,password:e.target[1].value})
          }).then(u=>u.text()).then(t=>console.log(t)).catch(r=>console.log("Error Page :"+r));
    }
    async function getdata() {
      const r=await fetch("http://localhost:5678/getdata").then(r=>r.json());
   
    // console.log(r);
    setvalue(r);
    console.log(value);
    }
  return (
    <div>
       
        <form onSubmit={process}>
            <input type="text"  id="name" placeholder="Enter the username" />
            <input type="password"  id="pass" placeholder="Enter the password" />
            <button>Submit</button>
        </form>
        
        <button onClick={getdata}>get</button>
      {
        value.map((i,index)=>(
          <div key={index}>
            <h1>{i.name}</h1>
            <h1>{i.password}</h1>
          </div>
        ))
      }
    </div>
  )
}

export default Form_concept
