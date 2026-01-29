'use client'

import { useSelector } from "react-redux"
import CardMovies from "./CardMovies"
import FiltreMovie from "../composants/FiltreMovie"

const ListMovies=()=>{
    const movies=useSelector(state=>state.movies)
    const search=useSelector(state=>state.search)
    return(

        <div >
            <FiltreMovie/>
            <br></br>
            <br></br>
            <br></br>
        <div  style={{display:'flex', justifyContent:'space-between'}}>
            
            {
                movies.filter((el)=>el.title.toUpperCase().includes(search.toUpperCase())).map((el)=><CardMovies key={el.id} el={el}/>)
            }

        </div>
        </div>
    )

}
export default ListMovies