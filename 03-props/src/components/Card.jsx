import React from 'react'

const Card = (props) => {


  return (
    <div>
      <div className="card">
        <img src={props.img} alt='not found'></img>
        <h1>{props.user} </h1>
        <p>I am het soni . learning react js from yt. my age is {props.age}</p>
        <button>View Profile.</button>
        
      </div>
    </div>
  )
}

export default Card
