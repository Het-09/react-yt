import React from 'react'

const App = () => {

  const submitHandler = ()=>{
    console.log('Form submitted');
    
  }

  return (
    <div>
      <form onSubmit={(submitHandler)}>
        <input type="text" placeholder='Enter your name' /><br />
        <button>submit</button>
      </form>
    </div>
  )
}

export default App