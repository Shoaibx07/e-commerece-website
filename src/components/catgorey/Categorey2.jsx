import React from 'react'
import Image1 from "../../assets/category/gaming.webp";
import Image2 from "../../assets/category/vr.webp";
import Image3 from "../../assets/category/speaker.webp";
import Button from '../shared/Button';
const Categorey2 = () => {
  return (
   <div className='py-8 '>
      <div className='max-auto  sm:px-15 px-4  '>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8  '>
          {/* first col */}
          <div className=' sm:col-span-2 py-10 pl-5 bg-gradient-to-br from-gray-400/90 to-gray-100
      text-white  rounded-3xl relative h-[320px] flex items-end '>
            <div>
              <div className='mb-4'>
                <p className='mb-[2px] text-white '>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-2 '>Laptop</p>
                <Button
                  text="Browse"
                  bgColor={"bg-primary"}
                  textColor={"text-white"}
                />


              </div>

            </div>
            <img src={Image1} className='md:w-[250px] w-[200px] absolute top-1/2  -translate-y-1/2 -right-0'></img>
          </div>
        
          {/* second colum */}
          <div className='py-10  pl-5 bg-gradient-to-br from-brand-green/90 to-brand-green /90
      text-white  rounded-3xl relative h-[320px] flex items-start '>
            <div>
              <div className='mb-4'>
                <p className='mb-[2px] text-white '>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-2 '>Gadget</p>
                <Button
                  text="Browser"
                  bgColor={"bg-white"}
                  textColor={"text-brand-green"}
                />


              </div>

            </div>
            <img src={Image2} className='w-[250px] md:w-[300px] absolute bottom-0 top-0]'></img>
          </div>
          {/* third colum */}
   
  <div className='py-10  pl-5 bg-gradient-to-br from-brand-blue to-brand-blue/70
      text-white  rounded-3xl relative h-[320px] flex items-start '>
            <div>
              <div className='mb-4'>
                <p className='mb-[2px] text-white '>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-20 mb-2 text-[rgb(255, 255, 255)] '>Earphone</p>
                <Button
                  text="Browser"
                  bgColor={"bg-white"}
                  textColor={"text-brand-blue "}
                />


              </div>

            </div>
            <img src={Image3} className='w-[200px] absolute right-0 bottom-0'></img>
          </div>



        </div>
      </div>
    </div>
  )
}

export default Categorey2
