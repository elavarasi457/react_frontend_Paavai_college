import React from 'react'

function Child({value={name:"divya",age:19,phone:456789}}) {
  return (
    <>
        {/* <h1>Child page working  {value}</h1> */}

        {/* {value.map((i)=>(
                <h1>{i}</h1>
        ))} */}

        {/* {Object.keys(value).map((i)=>(
            <h1>{i}</h1>
        ))}
        {Object.values(value).map((i)=>(
            <h1>{i}</h1>
        ))} */}
        {Object.entries(value).map((i)=>(
            i.map((j)=>(
                <h1>{j}</h1>
            ))
        ))}
    </>
  )
}

export default Child
