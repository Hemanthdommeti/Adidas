import React from 'react'
import { offer } from '../assets/images'
import Button from '../Comp/Button'
import { arrowRight } from '../assets/icons'
const Specialoffers = () => {
  return (
    <section className="flex flex-wrap items-center max-xl:flex-col-reverse 
     gap-10 max-container">
      <div className="flex-1">
         <img src={offer} width="773" height="687" className="object-contain w-full" />
      </div>
      <div className="flex flex-1 flex-col">
            <h2 className=" font-palanquin 
             text-4xl capitalize font-bold lg:max-w-lg">               
             <span className="text-coral-red inline-block mt-3">Special</span> Offer
            </h2>
           <p className=" mt-4 lg:max-w-lg info-text ">Ensuring th best premium comfort and style , and yes the fethered texture along with the newly developed cushon technology, Discover stylish Nike arrivals, Going Going GONE, Quitters 
             never win, Just Do It
           </p>
           <p className="mt-6 lg:max-w-lg info-text">
              Our dedication to detail and excellence in research & development ensures best quality and comfort
           </p>
           <div className="mt-11 flex flex-wrap gap-4 ">
             {/* Link both actions to existing sections. */}
             <Button href="#products" label="Shop now" iconURL={arrowRight}/>
             <Button href="#about-us" label="Learn More" backgroundColor='bg-white'
              borderColor='border-slate-gray' textColor='text-slate-gray'/>
           </div>
      </div>

    </section>
  )
}

export default Specialoffers
