import React, { useEffect, useState } from 'react'
import UseContext_main from '../UseContext/UseContext_main';

function UseEffect_concept() {
    // console.log("function working");
    const [data,setdata]=useState(0);

    useEffect(()=>{
        // console.log("useffect working") //mount
        return ()=>{
          console.log("unmount"); //unmount
        }
    },[data])

    
    function process(e)
    {
      if(e.target.value==="add")
      {
        
        setdata(data+1);
    }
    else
        {
          setdata(data-1);

      }
    }
  return (
    <div>
      <h1>useEffect concept</h1>
      <h1>{data}</h1>
      <button onClick={process} value="add">Add</button>
      <button onClick={process} value="sub">Sub</button>
      {/* <UseContext_main/> */}
    </div>
  )
}

export default UseEffect_concept
