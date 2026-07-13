import React from 'react'
import Image1 from "../../assets/category/earphone.webp";
import Image2 from "../../assets/category/watch.webp";
import Image3 from "../../assets/category/macbook.webp";
import Button from '../shared/Button';



const Categorey = () => {
  return (
    <div className='py-8 '>
      <div className='mx-auto container sm:px-15 px-4  '>
        <div className='grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 grid gap-8  '>
          {/* first col */}
          <div className='py-10  pl-5 bg-gradient-to-br from-black/90 to-black/70
      text-white  rounded-3xl relative h-[320px] flex items-end '>
            <div>
              <div className='mb-4'>
                <p className='mb-[2px] text-gray-400 '>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-20 mb-2 text-[rgb(255, 255, 255)] '>Earphone</p>
                <Button
                  text="Browser"
                  bgColor={"bg-primary"}
                  textColor={"text-white"}
                />


              </div>

            </div>
            <img src={Image1} className='w-[320px] absolute bottom-0'></img>
          </div>
          {/* second colum */}
          <div className='py-10  pl-5 bg-gradient-to-br from-brand-yellow/90 to-brand-yellow/90
      text-white  rounded-3xl relative h-[320px] flex items-end '>
            <div>
              <div className='mb-4'>
                <p className='mb-[2px] text-white '>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-2 '>Gadget</p>
                <Button
                  text="Browser"
                  bgColor={"bg-white"}
                  textColor={"text-brand-yellow"}
                />


              </div>

            </div>
            <img src={Image2} className='w-[320px] absolute right lg:top-[40px]'></img>
          </div>
          {/* third colum */}
   <div className=' sm:col-span-2 py-10 pl-5 bg-gradient-to-br from-primary/90 to-primary/90
      text-white  rounded-3xl relative h-[320px] flex items-end '>
            <div>
              <div className='mb-4'>
                <p className='mb-[2px] text-white '>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-2 '>Laptop</p>
                <Button
                  text="Browse"
                  bgColor={"bg-white"}
                  textColor={"text-primary"}
                />


              </div>

            </div>
            <img src={Image3} className='md:w-[250px] w-[200px]  absolute top-1/2  -translate-y-1/2 -right-0'></img>
          </div>




        </div>
      </div>
    </div>


  )
}

export default Categorey
