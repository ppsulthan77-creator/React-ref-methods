import React, {useRef} from 'react'

function Inputref() {
const inputref = useRef(null)
console.log("input ref............................",inputref);

const handlefocus = ()=>{


    inputref.current.focus()
    inputref.current.style.backgroundColor = 'red'
}

  return (
    <div>
        <input type="text" ref={inputref} placeholder='etxttt' />
        <button onClick={handlefocus}>Focus point</button>
    </div>
  )
}

export default Inputref