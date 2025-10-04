import React from 'react'

function info(props) {
    console.log(props);
    
  return (
    <div> 
      { props.student && 
      <div>
  My name is {props.name}, I'm {props.age} years old <img  src={props.image} alt="" /> 
        
      </div> }
    
    </div>
  )
}

export default info
