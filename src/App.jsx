import React from 'react'
import { useEffect,useState } from 'react'


function App() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(()=>{
    let timer;
    if(isRunning ===true){
      timer = setInterval(() => {
        setTime(prev => prev + 1)

      },1000);
    }
    return () => clearInterval(timer)

    
  },[isRunning]);

  const minutes = Math.floor(time / 60).toString().padStart(2, '0');
  const seconds = (time % 60).toString().padStart(2, '0');

  
  return (
    <>
    <div> Stopwatch</div>
    

    <div>
  {minutes}:{seconds}
</div>


    <button onClick={()=> setIsRunning(true)}>start</button>
    <button onClick={()=> setIsRunning(false)}>stop</button>
    <button onClick={() => {setIsRunning(false) ;setTime(0)}}>Reset </button>
    </>
  )
}

export default App