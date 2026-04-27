import React, { Fragment } from 'react'
// import s from "./assets/react.svg"
// import "./App.css"
// import f from "./App.module.css";
// import Home from "./components/Home"
// import { BrowserRouter, createBrowserRouter, Route, Router, RouterProvider, Routes } from 'react-router-dom';
// import Child from './components/child/Child';
// import { MyContext } from './components/UseContext/UseContect_concept';
// import UseContext_main from './components/UseContext/UseContext_main';
// import UseRef_concept from './components/UseRef/UseRef_concept';
import Form_concept from './components/Form_concept/Form_concept';

function App() {
  console.log("function working ");
  // const r=createBrowserRouter([
  //   {
  //     path:"/",
  //     element:<Home/>
  //   },
  //   {
  //     path:"/child",
  //     element:<Child/>
  //   }
  // ])
  return (
    // <Fragment>
    //   <h1>react project</h1>
    //   <h1>react project</h1>
    // </Fragment>
    <>
  <Form_concept/>
    {/* <UseRef_concept/> */}
    {/* <RouterProvider router={r}></RouterProvider> */}
    {/* <Home/>
        <h1 className={f.test}>hii</h1>
        <h1 className={f.test}>hello</h1>
      <img src="favicon.svg" alt="" />
      <img src={s} alt="" /> */}
      {/* <Home/>
  <BrowserRouter>
        <Routes>
          <Route path="/" element={ <Home/> }></Route>
          <Route path="/child" element={<Child/>}></Route>
        </Routes>
  </BrowserRouter> */}
    </>
  )
}
// rfce
export default App
