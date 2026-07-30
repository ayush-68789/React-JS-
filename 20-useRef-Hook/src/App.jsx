import React, { use, useEffect, useRef, useState } from 'react'

const App = () => {
    const [value , setValue] = useState(0) ; 
    // const [comp , setComp ] = useState(0) ; 
    const count = useRef(0) ; 
    const change = useRef() ; 
    // console.log(count)
    useEffect(()=> {
        // setComp(comp + 1) ; 
        count.current += 1 ; 
    }, )

    const btnClick = () => {
        console.log(change.current) ; 
        change.current.style.background = "blue" ;
    }
    
    return (
        <div>
            <button onClick={()=>{
                setValue (value + 1) ; 
            }}>
                +1
            </button>
            <h3>{value}</h3>
            <button onClick={()=>{
                setValue (value-1); 
            }}>
                -1
            </button>

            <h1>
                Render  Count : {count.current}
            </h1>

            <input type="text" ref={change}/>
            <button onClick={btnClick}>Click Here</button>
        </div>
    )
}

export default App