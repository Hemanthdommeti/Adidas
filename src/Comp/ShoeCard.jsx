import React from 'react'

const ShoeCard = ({number, imgURL, changeBigShoeImage, bigShoeImg}) => {
  const handleClick=()=>{
    if(bigShoeImg!==imgURL.bigShoe){
        changeBigShoeImage(imgURL.bigShoe)
    }
  }
  // Native buttons support keyboard selection and announce the current shoe.
  return (
    <button type="button" aria-label={`Preview shoe ${number}`} aria-pressed={bigShoeImg === imgURL.bigShoe} className={`border-2 rounded-xl 
     ${bigShoeImg===imgURL.bigShoe ? 'border-coral-red': 'border-transparent'} cursor-pointer max-sm:flex-1 `} onClick={handleClick}>
      <span className="flex justify-center items-center bg-card bg-center bg-cover
          sm:w-40 sm:h-40 rounded-xl max-sm:p-4">
         <img src={imgURL.thumbnail} alt="shoe collection" width="127" height="103"
         className="object-contain"/>
      </span>
    </button>
  )
}

export default ShoeCard
