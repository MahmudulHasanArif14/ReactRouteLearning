import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom';

const About = () => {

  const navigate = useNavigate();

  const handleShowMore = () => {
 
    navigate("/about/details");
  }
  return (
    <div>

      <h1>About Us</h1>
      <p>We are a team of passionate developers dedicated to creating innovative solutions that empower businesses and individuals alike. Our mission is to leverage technology to drive growth, enhance user experiences, and make a positive impact on the world. With a focus on quality, creativity, and collaboration, we strive to deliver exceptional products and services that exceed our clients' expectations.</p>
      <button onClick={handleShowMore} className='text-xl bg-blue-400 rounded p-3 m-2'>Click to show more</button>

      <Outlet />

    </div>
  )
}

export default About