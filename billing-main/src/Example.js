import React, { useState } from 'react'

function Example() {
  const [text,setText]=useState();
  const [result,setResult]=useState()

  const check=()=>{
    setResult(text);

  }

  return (
    <div>
      <div>
      <input type="text"  value={text} onChange={(e)=>setText(e.target.value)} onKeyUp={() => setResult(text)} />

      <button type='submit' onClick={check}>click</button>
      </div>
      <div>
        <textarea type='text' value={result} />


      </div>
      
    </div>

  )
}

export default Example