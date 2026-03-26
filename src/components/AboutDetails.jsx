import React from 'react'
import { useNavigate } from 'react-router-dom'

const AboutDetails = () => {
    const navigate = useNavigate();
  return (
    <div>
      <h1>About Details</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas,
        voluptate. Doloribus, quisquam. Voluptas, voluptate. Doloribus,
        quisquam. Voluptas, voluptate. Doloribus, quisquam. Voluptas, voluptate.
        Doloribus, quisquam.
      </p>
      <button
        className="p-2 bg-amber-50 text-black rounded"
        onClick={()=>navigate(-1)}
      >
        {" "}
        Back to About
      </button>
    </div>
  );
}

export default AboutDetails