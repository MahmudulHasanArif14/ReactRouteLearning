import React from 'react'
import { useNavigate } from 'react-router-dom';

const Service = () => {


  const navigate = useNavigate();

  const handleDetails = (name) => {
    navigate(`detail/${name}`);
  }






  return (
    <div className="p-5 m-5 border-2 border-gray-300 rounded-lg flex flex-col gap-5">
      <h1 className="font-thin text-3xl">Services</h1>
      <div>
        <h2 className="font-bold text-xl">Services 1</h2>
        <button
          onClick={() => handleDetails("services1")}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Click to see details
        </button>
      </div>
      <div>
        <h2 className="font-bold text-xl">Services 2</h2>
        <button
          onClick={() => handleDetails("services2")}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Click to see details
        </button>
      </div>
      <div>
        <h2 className="font-bold text-xl">Services 3</h2>
        <button
          onClick={() => handleDetails("services3")}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Click to see details
        </button>
      </div>
    </div>
  );
}

export default Service