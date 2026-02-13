import React from 'react'
// import axios from 'axios'
import axios from './Axios/Axios'
const App = () => {
  return (
    <div> 
      <h1>App</h1>
      <button onClick={async()=>{
        try{
          const res = await axios.get("/")
          // const res = await axios.get("http://localhost:3000/",{
          //   withCredentials:true,
          //   headers:{
          //     Authorization:
          //   }
          // })
          console.log(res)
        }catch(err){
          console.log("Axios Error : ",err)
        }
      }}>Click Me</button>
    </div>
  )
}

export default App