import React from 'react'
import './Hero.css'
import {Link} from 'react-router-dom'
import kurta from '../Assets/kurta.webp'
import kurta2 from '../Assets/kurta2.avif'
import kurti1 from '../Assets/kurti3.webp'
import sarees1 from '../Assets/sares2.webp'
import sarees2 from '../Assets/sarres1.webp'



const Hero = () => {
  return (
    <div className='hero'>
<div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active ">
    
    <div className='slide1'>
      
      <div className='left'>
      <h1>EXPLORE YOUR <br /> TRUE CREATIVE <br /> FESHION</h1>
      
      <p>Refresh your style with on-trend pieces from clothing <br /> collection anyone can get dressed up. </p>
      <button> <Link to='/men'>Shop Now</Link></button>
        
      </div>
      <div className='right'>
         <img src={kurta} class="d-block "  height='20px' alt="..." className='kurta1' />
         <img src={kurta2} class="d-block " alt="..." className='kurta2' />
      </div>
    </div>

    </div>

    <div class="carousel-item">

      <div className='left2'>
      <img src={sarees1} class="d-block " alt="..." width='40px' />
      <img src={kurti1} class="d-block " alt="..." width='40px' />
      <img src={sarees2} class="d-block " alt="..." width='40px' />

      </div>
      <div className='riht2'></div>
    </div>


    <div class="carousel-item">
      <img src="..." class="d-block w-100" alt="..." />
    </div>
    <div class="carousel-item">
      <img src="..." class="d-block w-100" alt="..." />
    </div>
    <div class="carousel-item">
      <img src="..." class="d-block w-100" alt="..." />
    </div>
    <div class="carousel-item">
      <img src="..." class="d-block w-100" alt="..." />
    </div>
  </div>



  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
    </div>
  )
}

export default Hero
