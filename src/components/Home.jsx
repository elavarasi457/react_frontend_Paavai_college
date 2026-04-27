import React, { useState } from 'react'
// import s from "./Home.module.css"
import Child from './child/Child'
import { Link, NavLink } from 'react-router-dom'
import UseEffect_concept from './UseEffect/UseEffect_concept';
import UseContext_main from './UseContext/UseContext_main';
import { MyContext } from './UseContext/UseContect_concept';

function Home() {
  // const a=["one","two","three"];
  // const a={
  //   name:"balaji",
  //   age:20,
  //   phone:456789
  // }

  const [name,setname]=useState([]);
  function updatedata(e)
  {
    console.log(e.target.value);
    // setname(e.target.value);

    setname((v)=>({...v,[e.target.name]:e.target.value}));
    const username=/^[a-zA-Z0-9_-]{6,20}$/;
    // console.log(username.test(e.target.value))
    // console.log(username.test(name.username))
    if(username.test(name.username))
    {
      // alert("working")
      setname((v)=>({...v,error:" "}));
    }
    else
      {
      setname((v)=>({...v,error:"Username Invaild"}));

    }

  }
  return (
   <>
   {/* <h1>{name.username}</h1> */}

   <input type="text" name="username" onChange={updatedata}/>
   <h1 style={{color:"red"}}>{name.error}</h1>
    <MyContext.Provider value={{name1:"saran",age1:30}}> <UseContext_main/> </MyContext.Provider>
   <UseEffect_concept/>
   {/* <UseContext_main/> */}
    {/* <h1 className={s.mgs}>Home page</h1> */}
    {/* <Child value={a}/>
    <h1>home page</h1>
    <Child/> */}
    {/* <button><a href="/child">Child</a></button>
    <button> <Link to={"/child"}>link</Link> </button>
    <button><NavLink to={"/child"}>nav link</NavLink> </button> */}

    </>
  )
}

export default Home
