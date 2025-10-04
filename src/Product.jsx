import React from 'react'
import './Products.css'

function Product(props) {
  console.log(props);
  
  return (
    <div>
      <div className='prodact'>
        { props.discount &&
        <p className='discount'>{props.discount}</p>
        }
      <img className='image' src={props.image} alt="" />
      <div className='info'> 
    <h2>{props.title}</h2>
     <p>{props.price}</p>
         </div>
   
    </div>
    
    </div>
  )
}

export default Product