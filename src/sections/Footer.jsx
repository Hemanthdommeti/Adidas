import React from 'react'
import { footerLogo } from '../assets/images'
import { socialMedia, footerLinks } from '../constants'

const Footer = () => {
  return (
    <footer className="max-container">
      <div className="flex justify-between items-start gap-10
       flex-wrap max-lg:flex-col">
        <div className="flex flex-col items-start">
          <a href="/">
            <img src={footerLogo} width="150" height="46"/>
          </a>
        </div>
        <p className="mt-3 text-base leading-7 font-montserrat text-white-400 sm:max-w-sm">Lorem ipsum dolor sit amet consectetur 
          adipisicing elit. Praesentium rerum, 
          assumenda laudantium laboriosam dicta nulla 
          
        </p>
        <div className="flex items-center gap-5 mt-5">
          {socialMedia.map((icon)=>(
            <div className="flex justify-center items-center w-12 h-12 bg-white rounded-full">
              <img src={icon.src} alt={icon.src} width="24" height="24"/>
            </div>
          ))}
        </div>

      </div><br/><br/>
      <div className="flex flex-1 justify-between lg:gap-10 gap-20 flex-wrap">
         {footerLinks.map((section)=>(
            <div key={section}>
               <h4 className="text-white font-montserrat text-2xl leading-normal font-medium mb-6">
                 {section.title}
               </h4>
                <ul>
                 {section.links.map((link)=>(
                  <li key = {link.name} className="mt-3 text-white font-montserrat 
                   text-base leading-normal hover:text-slate-gray">
                     <a>{link.name}</a>

                  </li>
                 ))}
                </ul>
              </div>  
        ))}
               
               

            
         
      </div>
      
    </footer>
  )
}

export default Footer
