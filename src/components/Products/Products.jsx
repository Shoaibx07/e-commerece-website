import React from 'react'
import Heading from '../shared/Heading'
import Productscard from './Productscard'
import Img1 from "../../assets/product/p-1.webp";
import Img2 from "../../assets/product/p-2.webp";
import Img3 from "../../assets/product/p-3.webp";
import Img4 from "../../assets/product/p-4.webp";
import Img5 from "../../assets/product/p-5.webp";
import Img6 from "../../assets/product/p-9.webp";
import Img7 from "../../assets/product/p-7.webp";


const ProductsData=[
    {
        id:1,
            img:Img1,
            title:"Boat Headphone",
            price:"$120",
            aosDelay:"0"
    },
     {
        id:1,
            img:Img2,
            title:"Rocky Mountain",
            price:"$240",
            aosDelay:"200"
    },
     {
        id:1,
            img:Img3,
            title:"Goggles",
            price:"#320",
            aosDelay:"400"
    },
     {
        id:1,
            img:Img4,
            title:"Printed",
            price:"$700",
            aosDelay:"600"
    },
]
const ProductsData2=[
    {
        id:1,
            img:Img5,
            title:"Boat Headphone",
            price:"$120",
            aosDelay:"0"
    },
     {
        id:1,
            img:Img6,
            title:"Rocky Mountain",
            price:"$240",
            aosDelay:"200"
    },
     {
        id:1,
            img:Img7,
            title:"Goggles",
            price:"#320",
            aosDelay:"400"
    },
     {
        id:1,
            img:Img3,
            title:"Printed",
            price:"$700",
            aosDelay:"600"
    },
]
const Products = () => {
  return (
    <div>
      <div className=' px-15  py-4 '>
        {/* header-section */}
        <Heading title="Our Products" subtitle={"Explore Our Products "}/>
        {/* body section */}
        <Productscard data={ProductsData}/>
        <Productscard data={ProductsData2}/>

        </div>
    </div>
  )
}

export default Products
