import React from 'react'

const Card = (props) => {
    console.log(props)
  return (
    <div className='mr-8 bg-white text-black inline-block p-5 text-center rounded'>
       <img className='ml-8 h-32 w-32 rounded-full mb-3' src={props.profile_photo} alt="" />
        <h1 className='text-2xl font-semibold mb-4 '>{props.username}</h1>
        <h4 className='text-blue-400 font-bold'>{props.prof}</h4>
        <h2>{props.city}, {props.age}</h2>
        <button className='mt-5 bg-emerald-700 text-white py-2 px-4 rounded hover:bg-emerald-800'>Add friend</button>
    </div>
  )
}

export default Card