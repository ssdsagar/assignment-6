
import Cart from "./components/card/Cart"
import StepOne from "./components/footer/StepOne"
import Header from "./components/header/Header"
import Navbar from "./components/header/Navbar"

import Main from "./components/main/Main"
import Product from "./components/product/Product"

const getModels = async () =>{
    const res =  await fetch("/models.json")
    return res.json()
}

const modelPromise = getModels()


function App() {
 
  return (
    <>
     
        <div>
         <Navbar></Navbar>
         <Header></Header>
         <Main modelPromise={modelPromise} ></Main>
         <Product modelPromise={modelPromise} ></Product>
         <Cart></Cart>
         <StepOne></StepOne>
        </div>
      

   
    </>
  )
}

export default App
