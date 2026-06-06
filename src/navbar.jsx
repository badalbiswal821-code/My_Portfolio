import React from 'react'
import Ham from './ham'
import './navbar.css'

const navbar = () => {
  return (
    
        <nav>
            <div className="container">


          <div className="ham">

            <Ham/>
          </div>

            <div className="left">
                <img width={30} src="image/badal.png" alt="" />
                <div className="textme">
                  <h4>Badal Badal</h4>
                  <p>Frontend Developer</p>
                </div>
                
            </div>

            <div className="right">
                <ul className='ul'>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#project">Project</a></li>
                    <li><a href="#contact">Contact</a></li>
                    
    

                </ul>
            </div>



            </div>
        </nav>
      

  )
}

export default navbar
