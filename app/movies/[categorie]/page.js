'use client'

import { useParams } from "next/navigation"
import { useSelector } from "react-redux"
import CardMovies from "../CardMovies"

const Cate=()=>{
    const {categorie}=useParams()
    const movies=useSelector(state=>state.movies)
    return(
        <div>
            {
                movies.filter((el)=>el.categorie===categorie).map((el)=><CardMovies el={el} key={el.id}/>)
            }

        </div>
    )
}
export default Cate