import React from 'react'
import Button from '../Comp/Button'
import {shoe8} from '../assets/images'

const SuperiorQuality = () => {
  return (
    <section id="about-us"
     className="flex justify-between items-center max-lg:flex-col gap-10 w-full max-container">
      <div className="flex flex-1 flex-col">
            <h2 className=" font-palanquin 
             text-4xl capitalize font-bold lg:max-w-lg">We Provide You               
            <span className="text-coral-red inline-block mt-3">&nbsp;Super</span>
            <span className="text-coral-red inline-block mt-3">Quality</span> Shoes 
           </h2>
           <p className=" mt-4 lg:max-w-lg info-text "
            >Ensuring th best premium comfort and style , and yes the fethered texture along with the newly developed cushon technology, Discover stylish Nike arrivals, Going Going GONE, Quitters 
            never win, Just Do It
           </p>
           <p className="mt-6 lg:max-w-lg info-text">
              Our dedication to detail and excellence in research & development ensures best quality and comfort
           </p>
           <div className="mt-11">
             {/* Take visitors to the product list. */}
             <Button href="#products" label="View products" />
           </div>
      </div>
      <div className="flex-1 flex justify-center items-center">
        <img src={shoe8} alt="shoe8" width="570" height={522} className="object-contain"/>

      </div>
     </section>
  )
}

export default SuperiorQuality
