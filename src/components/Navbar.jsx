import React from 'react'
import { FaSearch } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { FaCaretDown } from "react-icons/fa";
import Darkmode from './Darkmode';


const Menulinks = [
    {
        name: "Home",
        link: "/#"
    },
    {
        name: "Shop",
        link: "/shop"
    },
    {
        name: "About",
        link: "/about"
    },
    {
        name: "Blogs",
        link: "/blogs"
    }
];
const Dropdown = [
    {
        name: "Trending products",
        link: "/#"
    },
    {
        name: "Best sellers",
        link: "/#"
    },
    {
        name: "Top rated",
        link: "/#"
    }
];

const Navbar = () => {
    return (
        <div className="bg-brand-white  dark:bg-black    dark:text-brand-white duration-200 relative z-40 ">
            <div className='py-2 px-3 sm:px-15   flex items-center justify-between ' >
                <div className="   gap-6 flex items-center ">
                    <div className="flex items-center   ">
                        <a
                            className="text-2xl font-semibold tracking-widest uppercase sm:text-3xl text-primary"
                            href="#">e shop</a></div>
                    {/* menu items */}
                    <div className='hidden lg:block ' >
                        <ul className='flex items-center gap-6 justify-center'>
                            {
                                Menulinks.map((item, index) => (
                                    <li key={index} className="">
                                        <a className='inline-block px-4 text-1xl font-semibold text-gray-500 hover:text-black dark:text-white duration-200' href={item.link}>{item.name}</a>
                                    </li>
                                ))
                            }
                            {/* //dropdown  */}
                            <li className="relative group cursor-pointer">
                                <a href="#" className="flex items-center text-1xl font-semibold gap-[2px]  text-gray-500 dark:hover:text-white  hover:text-black dark:text-white duration-200 py-2">
                            
                                    Quick Links
                                      <span>
                                    <FaCaretDown className=' text-gray-500 hover:text-black dark:text-white duration-200 group-hover:rotate-180 duration-300' />
                                </span>
                                </a>
                                {/* dropdown links */}
                                <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white shadow-md dark:bg-gray-800 p-2 text-black dark:text-white">
                                    <ul className="space-y-2">
                                        {
                                            Dropdown.map((item, index) => (
                                                <li key={index} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                                                    <a href={item.link}
                                                     className="text-gray-500 dark:text-white hover:text-black dark:hover:text-white duration-200 p-2 hover:bg-primary/20 inline-block w-full rounded-md">
                                                        {item.name}
                                                    </a>
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                              
                            </li>
                        </ul>
                    </div>
                </div>
                {/* navbar right */}
                <div className="flex items-center gap-4 justify-between " >
                    {/* search bar section */}
                    <div className="hidden sm:block relative group ">
                        <input className="search-bar" type="text" placeholder='search'></input>
                        <FaSearch className='text-1xl text-grey-600 dark:text-gray-400  group-hover:text-primary dark:text-gray-400 absolute
                    top-1/2  -translate-y-1/2 right-3 duration-200' />
                    </div>
                    <button className='relative p-3' >
                        <FaCartShopping className='text-2xl text-gray-600 dark:text-gray-400 duration-200 hover:text-primary dark:hover:text-gray-300' />
                        <div className='absolute top-0 right-0 bg-primary text-white text-xs rounded-full h-4 w-4 flex items-center justify-center'>4</div>
                    </button>

                    {/* dark section */}
                    <div>
                        <Darkmode />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
