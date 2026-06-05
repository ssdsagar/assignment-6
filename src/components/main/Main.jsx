import { useState } from "react";
import Product from "../product/Product";
import Cart from "../card/Cart";







const Main = ({modelPromose}) => {
const [selectedType,setSelectedType]=useState("available");
console.log(selectedType,"selectedType")

    return (
        <div className="w-10/12 mx-auto" >
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold">Premium Digital Tools</h2>
                <p className="text-center items-center">Choose from our curated collection of premium digital products designed to boost your productivity and creativity.</p>
            </div>

            <div className=" text-center items-center">
                <button 
                onClick={() => setSelectedType("available")}
                >Products</button>
                <button 
                 onClick={() => setSelectedType("cart")}
                > cart(2)</button>
            </div>
{selectedType === "available" ? (
  <Product modelPromise={modelPromose} />
) : (
  <Cart/>
)}
            <div>

            </div>

  <div>
                
            </div>
        </div>



    );
};

export default Main;