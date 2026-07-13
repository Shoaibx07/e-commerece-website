import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/herosection/Hero'
import Categorey from './components/catgorey/Categorey'
import Categorey2 from './components/catgorey/Categorey2'
import Services from './components/Services/Services'
import Banner from './components/banner/Banner'
import headphone from './assets/hero/headphone.webp'
import Products from './components/Products/Products'
import Heading from './components/shared/Heading'
import smartwatch2 from "./assets/category/smartwatch2-removebg-preview.webp"
import Blogs from './components/blogs/Blogs'
import Partners from './components/Partners/Partners'
import Footer from './components/footer/Footer'
const BannerData={
  discount:"30%OFF",
  title:"Fine Smile",
  date:"10 Jun to 28 Jun",
  image:headphone,
  title2:"Air Solo Bass",
title3:"Winter Sale",
title4:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque reiciendis",
bgColor:"#f42c37",
color:"#f42c37",
}
const BannerData2={
  discount:"30%OFF",
  title:"Happy Hours",
  date:"14 Jan to 28 Jan",
  image:smartwatch2,
  title2:"Air Solo Bass",
title3:"Winter Sale",
title4:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque reiciendis",
bgColor:"#2dcc6f",
color:"#2dcc6f",
};


const App = () => {
  return (
    <div className='bg-white dark:bg-gray-900 dark:text-white  duration-200 overflow-hidden'>
      <Navbar />
      <Hero />
      <Categorey />
      <Categorey2 />
      <Services />
      <Banner data={BannerData}/>
      <Products/>
      <Banner data={BannerData2}/>
      <Blogs/>
      <Partners/>
      <Footer/>
    </div>
  )
}

export default App
