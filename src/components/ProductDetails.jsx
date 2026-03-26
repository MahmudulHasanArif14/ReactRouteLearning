import React from 'react'
import { useNavigate } from 'react-router-dom';

const ProductDetails = () => {

      const navigate=useNavigate();
  return (
      <div>
          <h1>Product Details</h1>
          <p>This is the details page for the selected product.</p>
          <button className='text-2xl bg-blue-500 text-white p-2 ' onClick={()=>navigate(-1)}>Go back</button>
    </div>
  )
}

export default ProductDetails