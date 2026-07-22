import axios from 'axios'
import React, { useEffect, useState } from 'react'

const FetchMultiPost = () => {
    const[posts,setPost]=useState([])

    useEffect(()=>{
          axios.get("https://jsonplaceholder.typicode.com/posts")
          .then((res)=>setPost(res.data))
          .catch((err)=>console.log(err)
          )

    },[])
  return (
    <>
    <ul>
      {
        posts.map((post)=>(
          <li key={post.id}>{post.title}</li>
        ))
      }
    </ul>
 
    </>
  )
}

export default FetchMultiPost