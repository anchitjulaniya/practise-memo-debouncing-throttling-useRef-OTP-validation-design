import React, { useState } from 'react'
import useDebounce from '@/hooks/useDebounce'

function App() {
  const [textDebounced, setTextDebounced] = useState('');
  const [textThrottle, setTextThrottle] = useState('');
  const debouncedSearch = useDebounce(textDebounced, 200);

 const ourDebouncing = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(()=>fn(...args),delay);
  }
 }

 const ourThrottle = (fn, delay) => {
  let timer;
  return (...args)=>{
    if(!timer){
      fn(...args);
      timer = setTimeout(()=>{
        timer = null;
      }, delay);
    }
  }
 }
 const handleChangle = (e)=>{
  console.log(e.target.value);
 }
 const debo = ourDebouncing(handleChangle,600);
 const thro = ourThrottle(handleChangle, 500);

  return (
    <>
      <input type='text' onChange={ourDebouncing(handleChangle,600)} />
      <input placeholder='throtle' type='text' onChange={ourThrottle(handleChangle, 500)} />
    </>
  )
}

export default App
