import React from 'react'
import Slider from "react-slick";
import headphone from "../../assets/hero/headphone.webp"
import vr from "../../assets/category/vr.webp"
import macbook from "../../assets/category/macbook.webp"
import Button from '../shared/Button';
const Herodata = [
    {
        id: 1,
        image: headphone,
        subtitle: "Beats Solo",
        Title: "Wireless ",
        title2: "Headphones",


    },
    {
        id: 2,
        image: vr,
        subtitle: "Beats Solo",
        Title: "Wireless ",
        title2: "virtual",
    },
    {
        id: 3,
        image: macbook,
        subtitle: "Beats Solo",
        Title: "Branded ",
        title2: "Laptop",
    }
]
// from ract-icons
const Hero = () => {
    const SliderComponent = Slider.default || Slider;

    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        cssEase: "ease-in-out",
        pauseOnHover: false,
        pauseOnFocus: true,
    };

    return (
        <div className="container  mx-auto sm:px-6   ">
            <div className="overflow-hidden rounded-3xl  min-h-[450px] sm:min-h-[550px] hero-bg-color flex items-center justify-center">
                <div className="container px-4 mx-auto  sm:px-10 pb-8 sm:pb-0">
                {/* hero section */}
                <SliderComponent {...settings}>
                    {
                        Herodata.map((data) => (
                            <div key={data.id}>
                                <div className="grid grid-cols-1 sm:grid-cols-2">
                                    {/* text content section */}
                                    <div className='flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left sm:order-2 order-1 relative z-10 '>
                                        <h1 className='text-2xl sm:text-6xl lg:text-2xl font-bold'>{data.subtitle}</h1>
                                        <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold'>{data.Title} </h1>
                                        <h1 className='text-5xl uppercase text-white dark:text-white/5 sm:text-[80xpx]
                                        md:text-[100px] xl:text-[150px] font-bold'>{data.title2}</h1>
                                        <div>
                                        <Button 
                                        text="shop by category"
                                        bgColor="bg-primary "
                                         textColor="text-white"/>
                                        </div>
                                    </div>
                                    {/* image content section */}
                                    <div className='order-1 sm:order-2'>
                                        <div>
                                            <img src={data.image} alt="headphone" 
                                            className='w-[300px] sm-w[450px] h-[300px] sm:h-[450px] sm:scale-105 lg:scale-110
                                             object-contain mx-auto drop-shadow-[-8px _4px _6px_rgba(0,0,0,.4)] relative z-40'
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                </SliderComponent>
                </div>
            </div>
        </div>
    );
}

export default Hero
