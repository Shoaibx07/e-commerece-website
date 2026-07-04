import React, { useEffect, useState } from 'react'
import bright from '../assets/bright.png';
import dark from '../assets/dark.png';
const Darkmode = () => {
    const [theme, settheme] = useState(localStorage.getItem("theme") ? localStorage.getItem("theme") : "bright");
    //acess to html element
    const element =document.documentElement;
    // yeh div ka andr wla jb data run hote phr uska bad run hoga
    useEffect(() => { 
        // update theme value in local storage
        localStorage.setItem("theme", theme);
        
        // update theme in page
        if(theme==="dark"){
            element.classList.add("dark");
        }else{
            element.classList.remove("dark");   
        }
    }, [theme]);
  return (

    <div className="relative">
        <img
        onClick={() => settheme(theme === "dark" ? "bright" : "dark")} 
         src={bright} 
        className={'w-25   cursor-pointer absolute right-0 z-10 transition-all duration-300 ' + (theme === 'dark' ? 'opacity-0' : 'opacity-100')}
        alt="Dark Mode" />
        <img 
        onClick={() => settheme(theme === "dark" ? "bright" : "dark")} 
         src={dark} 
         className={'w-25 cursor-pointer ' + (theme === 'dark' ? 'opacity-100' : 'opacity-0')} 
         alt="Dark Mode" />

    </div>
  )
}

export default Darkmode
