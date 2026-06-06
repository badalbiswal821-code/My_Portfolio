import {useState} from 'react'
import './ham.css'

function ham (){
 const [isopen, setisopen] = useState(false);

 return(
  <>

  {!isopen ? (
    <img width={40} src="image/ham.png" alt=""  onClick={()=>
      setisopen(true)
    } style={{filter:'invert(1) brightness(2)'}} />
   ):(
    

    <div className="bar">
      <div className="one">
        <div className="one01">
                <div className="left">
                  <img width={30} src="image/badal.png" alt="" />
                  <div className="textme">
                    <h4>Badal Biswal</h4>
                    
                  </div>
                </div>
         <img width={40} src="image/close.png" alt=""  onClick={()=>
      setisopen(false)
    } style={{filter:'invert(1) brightness(2)'}} />
      </div>
      <input className='input' type="text" placeholder='search' />
      </div>
    <div className="ulbar">
      <ul >
        <a href="#home"><li className='li'>home</li></a>
        <a href="#skills"><li className='li'>Skills</li></a>
        <a href="#project"><li className='li'>Project</li></a>
        <a href="#contact"><li className='li'>Contact</li></a>
        
      </ul>
    </div>
    </div>
  )}
  
  </>
 )}

export default ham
