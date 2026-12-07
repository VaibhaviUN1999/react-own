import {useState} from "react";
function Counter(){
    const [count,setCount] = useState(0)
  
    return(
        <>
          <button onClick={()=>setCount(prev=>prev+1)}>click-me</button>
          <h1>{count}</h1>
        </>
    )
}
export default Counter