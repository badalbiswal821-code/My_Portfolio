import React from 'react'

import "./card.css"

const card = (props) => {
  return (
    <>
    <div className="card">

       <div className="first">
        <img width={70}  src={props.imageSrc} alt="" />
        {/* <img src={props.iconSrc} alt="" /> */}
       </div>
       <h3>{props.title}</h3>
       <p>{props.p}</p>
       
        </div>
        
  
    
    
    </>
  )
}

export default card
