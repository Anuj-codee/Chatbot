import React, { useEffect, useState } from "react";
import {checkheading, hasDoubleStarBold, removeDoubleStarBold, replaceheading} from "../helper"
function Answers({ ans, index }) {

  const [heading,setheading]=useState(false);
  const [answer,setanswer]=useState(ans)
  const [imp,setimp]=useState(false);
  console.log(index)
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
        // index===0?<span className="text-3xl">{answer}</span>:
        heading||imp?<span className="pt-2 text-lg block font-bold">{answer}</span>:<span>{answer}</span>}
    </>
  )
}

export default Answers;
