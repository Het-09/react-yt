import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(2)

  function increaseNum(){
    setNum(num+1)
  }
  function decreaseNum(){
    setNum(num-1)
  }
  function jumpBy(){
    setNum(num+5)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>Increase</button>
      <button onClick={decreaseNum}>Decrease</button> <br />
      <button onClick={jumpBy}>Jump by 5</button>
    </div>
  )
}

export default App