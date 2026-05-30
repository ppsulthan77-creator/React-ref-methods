import {useEffect,useState,useRef} from 'react'
import Inputref from "./Inputref";
function App() {

// const [count,setCount] = useState(0)
const ref = useRef(0)

console.log(ref);

const handleclick = ()=>{
// setCount(count+1)
// console.log(count);
ref.current = ref.current++
console.log(ref.current++);


}

useEffect(()=>{

console.log('component rendering');


})

  return (
    <>
    <div>
      <button onClick={handleclick}>Click</button><Inputref/>
    </div>
    </>
  )
}

export default App