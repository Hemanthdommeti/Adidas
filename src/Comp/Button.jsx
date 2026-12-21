import React from 'react'

// Use links for section navigation and keep form actions as buttons.
const Button = ({href, label, iconURL,backgroundColor, textColor, borderColor, fullWidth}) => {
  const Control = href ? 'a' : 'button'
  return (
    <Control href={href} className={`inline-flex transition-opacity hover:opacity-85 justify-center items-center gap-2 
     px-7 py-4 border font-montserrat text-lg 
     leading-none ${
      backgroundColor 
        ? `${backgroundColor} ${textColor} ${borderColor}`: "bg-coral-red  text-white border-coral-red"} ${fullWidth && 'w-full'} rounded-full `} >
        {label}
        {iconURL && <img src={iconURL} alt="arrow right icon"
         className="ml-2 rounded-full w-5 h-5"/> }

    </Control>
    
  )
}

export default Button
