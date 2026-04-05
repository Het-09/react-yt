
import React,{ useState } from 'react'
import { X } from 'lucide-react';


const App = () => {

  const [title, setTitle] = useState('')

  const [details, setDetails] = useState('')

  const [task, settask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()
    const copyTast = [...task];
    
    copyTast.push({title, details})    
    settask(copyTast)
    

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    settask(copyTask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white '>

      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 p-10 flex-col gap-4 items-start'>
        <h1 className='text-2xl font-bold'>Add a New Note</h1>
    
        
          <input 
          type="text"  
          className='px-5 w-full font-medium py-2 outline-none border-2 rounded '
          placeholder='Enter your note here...' 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

          <textarea 
          type="text" 
          className='px-5 py-2 font-medium w-full flex h-32 border-2 rounded' 
          placeholder='Write Details' 
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

          <button 
          className='bg-white w-full active:scale-95 text-black px-5 py-2 rounded'>
            Add Note</button>
           
      </form>
      <div className=' gap-5 lg:border-l p-10'>
        <h1 className='text-xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-[90%]'>
          {task.map(function(elem,idx){
            return (<div key={idx} className='flex justify-between flex-col      
            relative h-52 w-40 text-black px-4 pt-9 pb-5 rounded-xl bg-[url("https://tse3.mm.bing.net/th/id/OIP.rQE-2z4GsRRsCjlZrqiffwHaKX?pid=Api&P=0&h=180")] bg-cover bg-center'>
              <div>
                <h1 className='text-xl leading-tight font-bold'>{elem.title}</h1>
                <p className='mt-3 leading-tight font-medium text-gray-500'>{elem.details}</p>
              </div>
              <button onClick={() => {
                const copyTask = [...task];
                copyTask.splice(idx, 1);
                settask(copyTask);
              }} className='w-full cursor-pointer active:scale-95 bg-red-600 py-2 text-xs rounded font-bold text-white '>Delete</button>
              
            </div>
            ) 
          })}
          
        </div>
      </div>

    </div>
  )
}

export default App
