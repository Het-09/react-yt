import React from 'react'

const RightCardContent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white justify-center items-center flex h-12 w-12 rounded-full text-xl font-semibold'>{props.id}</h2>
            <div>
                <p className='text-xl leading-relaxed text-white mb-10 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate, beatae 
                    sapiente assumenda alias vitae</p>
                    <div className='flex justify-between'>
                        <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                        <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full'><i class="ri-arrow-right-line"></i></button>
                    </div>
            </div>

        </div>
  )
}

export default RightCardContent