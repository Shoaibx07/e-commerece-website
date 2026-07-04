import React from 'react'

const Button = ({ text, bgColor, textColor, handler = () => {} }) => {
  return (
    <button
      onClick={handler}
      className={`${bgColor} ${textColor} z-10 cursor-pointer hover:scale-105 duration-300 py-2 px-8 rounded-full relative`}
    >
      {text}
    </button>
  )
}

export default Button