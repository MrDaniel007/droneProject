import React from 'react'
import './About.css'
// import { user, user2 } from './data'

function About() {


    const ShowUser = ({data}) =>{
        return (
        <div className={`box ${data.age > 15 ? "green" : "blue"}`}> 
                <h3>{data.name}</h3>
                <h2>{data.age}</h2>
            </div>
        )
    }

  return (
    <div className='big'>
      About
      {
        user.map((item) => (
            <div key={item.id}>
                <h4>{item.name}</h4>
            </div>
        ))
      }
      {
        user.map((item) => (
            <ShowUser key={item.id} data={item}/>
        ))
      }  
{
    user2.map((item) =>(
            <ShowUser key={item.id} data={item}/>

    ))
}
</div>
  
  )
}

export default About
