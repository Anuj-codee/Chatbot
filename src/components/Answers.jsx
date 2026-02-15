import React, { useEffect, useState } from "react";
import {checkheading, hasDoubleStarBold, removeDoubleStarBold, replaceheading} from "../helper"
function Answers({ ans, index, roleof }) {

  const [heading,setheading]=useState(false);
  const [answer,setanswer]=useState(ans)
  const [imp,setimp]=useState(false);
  //console.log(index)
  useEffect(()=>{
    if(checkheading(ans)){
        setheading(true);
        setanswer(replaceheading(ans)); 
    }
    if(hasDoubleStarBold(ans)){
      setimp(true);
      setanswer(removeDoubleStarBold(ans));
    }
  },[])

  return (
    <>
        {
        //index===0 && roleof==="bot"?<span className="text-2xl">{answer}</span>:
        heading||imp?<span className="pt-2 block  font-semibold">{answer}</span>:<span className="text-zinc-300">{answer}</span>}
    </>
  )
}

export default Answers;
