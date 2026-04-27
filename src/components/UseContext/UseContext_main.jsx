import React, { useContext } from 'react'
import { MyContext } from './UseContect_concept'

function UseContext_main() {
    const{name1,age1}=useContext(MyContext);
  return (
    <div>
      <h1>{name1}</h1>
      <h1>{age1}</h1>-
      <h1>useContext page</h1>
    </div>
  )
}

export default UseContext_main
