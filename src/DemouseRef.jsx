import React, { useEffect, useRef } from 'react'



function DemouseRef() {
    const [y,setY] = React.useState(0);
    const ref = useRef(5);
    let x= 10;

    useEffect(() => {
        console.log(ref);
    },[])
  return (
    <div>DemouseRef

        <div>
            <button onClick={()=>{x=x+1;console.log(x);}}>CLick</button>
            <span>State x: {x}</span>
        </div>
        <div>
            <button onClick={()=>setY(y+1)}>CLick</button>
            <span>Let y: {y}</span>
        </div>
        <div>
            <button onClick={()=>ref.current=ref.current+1}>CLick</button>
            <span>Ref z: {ref.current}</span>
        </div>
    </div>
  )
}

export default DemouseRef