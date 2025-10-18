import React, { useRef } from 'react'

const App = () => {
  const myheadLine=useRef();
  const change =()=>{
    myheadLine.current.innerHTML="<ol><li>hello</li></ol>" ;
  }
  return (
    <div>
    <h1 ref={myheadLine}></h1>
    <button onClick={change}>Submit</button>



    </div>
  )
}

export default App