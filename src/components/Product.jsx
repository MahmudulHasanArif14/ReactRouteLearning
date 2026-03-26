import React from 'react'
import { useNavigate } from 'react-router-dom';

const Product = () => {


    const navigate=useNavigate();


    const handleDetails = () => {
        navigate("detail");
    }




  return (
    <div className="p-5 m-5 border-2 border-gray-300 rounded-lg flex flex-col gap-5">
      <h1 className="font-thin text-3xl">Products</h1>
      <div>
        <h2 className="font-bold text-xl">Product 1</h2>
        <button  onClick={handleDetails} className="bg-blue-500 text-white p-2 rounded">
          Click to see details
        </button>
      </div>
      <div>
        <h2 className="font-bold text-xl">Product 2</h2>
        <button onClick={handleDetails} className="bg-blue-500 text-white p-2 rounded">
          Click to see details
        </button>
      </div>
      <div>
        <h2 className="font-bold text-xl">Product 3</h2>
        <button onClick={handleDetails} className="bg-blue-500 text-white p-2 rounded">
          Click to see details
        </button>
      </div>
    </div>
  );
}

export default Product