import React from 'react'
import './Service.css'
import {card} from './data'

function Service() {
  const ShowService = ({data}) => {
    return (

  <h1></h1>
    )
  }
  return (
    <div className='container'>

      {
        card.map((item) => (
        <div className='cards' key={item.id}>
          <img className='img' src={item.image} alt="" />
       <div className='word'>   <h3>{item.title}</h3>
          <h3 className='price'>{item.price}</h3>
          <h3 className='prices'>{item.prices}</h3>
          <h3 className='pricew'>{item.pricew}</h3>
          </div>
          {item.discount && (
          <div className='discount'>{item.discount}</div>)}
        </div>
        ))
      }
      {/* {
        card.map((item) => (
          <ShowService key={item.id} data={item}/>
        ))
      } */}
    </div>
  )
}

export default Service
