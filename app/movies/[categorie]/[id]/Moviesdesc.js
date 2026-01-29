'use client'

import { useParams } from "next/navigation"
import { useSelector } from "react-redux"

const Moviesdesc=()=>{
    const movies=useSelector(state=>state.movies)
    const {id}=useParams()
    const found=movies.find((el)=>el.id==id)
    return(
        <div>
            <h1>{found.description}</h1>
            
            

        </div>
    )
}
export default Moviesdesc