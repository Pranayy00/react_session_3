import React, { useEffect, useState } from 'react'

const FetchSinglePost = () => {
    const[post,setPost]=useState({})
    const[Id,setId]=useState(0)

    const[buttonClicked,setButtonClicked]=useState(null)

    useEffect(()=>{
        axios.get(`https://jsonplaceholder.typicode.com/posts/${buttonClicked}`)
        .then((res)=>(res.data))
        .catch((err)=>console.log(err)
        )

    },[buttonClicked])

    const  handleClicked=()=>{
        setButtonClicked(Id)

    }

    

  return (
    <> 
  <input type="text" onChange={(e)=>setId(e.target.value)} />
  <button onClick={(e)=>{handleClicked}}>Submit</button>
  <h1>{post.title}</h1>

    </>
  )
}

export default FetchSinglePost