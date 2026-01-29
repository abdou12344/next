import { SETSEARCH } from "./TypeAction"

export const setsearch=(payload)=>{
    return(
        {type:SETSEARCH,payload}
    )
}