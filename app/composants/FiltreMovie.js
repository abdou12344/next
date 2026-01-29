'use client'

import { useDispatch, useSelector } from "react-redux"
import { setsearch } from "../redux/Action"

const FiltreMovie=()=>{
    const search=useSelector(state=>state.search)
    const dispatch=useDispatch()
    return(
        <div>
            <input value={search} onChange={(e)=>dispatch(setsearch(e.target.value))}/>
            <button onClick={()=>dispatch(setsearch(''))}>Reset</button>

        </div>
    )
}
export default FiltreMovie