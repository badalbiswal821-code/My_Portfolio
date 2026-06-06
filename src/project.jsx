import React from 'react'
import './project.css'

const project = (props) => {
  return (
    <div className='pr'>
      <img src={props.imageSrc} alt="" />
      <h3>{props.title}</h3>
      <p>{props.p}</p>
      
    </div>
  )
}

export default project
