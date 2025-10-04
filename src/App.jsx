import './App.css'

import Product from './Product'

function App() {

  return (
    <>


<div className='div-product'>
   <Product 
 title="Bike urbun"
 price={12500} image="https://mobileimages.lowes.com/productimages/83793f4b-b884-4429-bd08-09dfdb0da71d/65569471.jpg?size=pdhism" />
        
 <Product 
title="big bike"
price={16500} image="https://www.reidcycles.com.au/cdn/shop/files/UrbanC1_2.jpg?v=1715662257" 
 discount="-15%" />
                
 <Product 
  title="Priority 600 Belt"
 price={15600} image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6oYl0enPUEhAbXR8_FdIGqlHKCyXY2FPSCA&s" />
        
 <Product 
  title="Carpat XR1"
 price={230000} image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPDj5JSxbm8zy_DNwTNwN6PAKxHJvwshBVcjUgQqQlGH6rpPpX_S4oQgMI6HeR6JAc9tg&usqp=CAU" 
  discount="-22%"/>

  <Product 
 title="Ford Bronco eBike"
  price={27000} image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNYdkUDgICGWGyDLiUTJqOClk_BrdxhWWb9Q&s" />
    
   <Product 
  title="Stromer ST3 Pinion"
    price={61000} image="https://bikes.com/cdn/shop/files/Web_MY25_Element_C99_C3_29_Profile.jpg?v=1743703741&width=2500" 
      discount="-5%"/>
    <Product
  title="Reid Urban C1"
   price={29000} image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9fAxgF_SMRG89tmX15MrLHKNlYdtb68lKKA&s" /> 
           
   <Product
      title="bike"
      price={26000} image="https://diamondback-canada.ca/cdn/shop/products/333970735_01_14d446ea-bc4b-4561-b47c-8456140a6821_900x.jpg?v=1680271819" 
    discount="-15%"/> 
    <Product
    title="VoltBike Yukon"
     price={40000} image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMvXaSIJ98CWJV5apRUQNPx3Qkdl3TnMALdg&s" /> 
 <Product
   title="bike"
    price={34000} image="https://voltbike.com/cdn/shop/files/Yukon750-Gray-DS.jpg?v=1714414308" 
     discount="-18%"/> 
     <Product
   title="bike"
    price={44000} image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2zErHkU3ceXSD1xjkYBPlJ6BedxjF4ts0wQ&s" /> 

  <Product
   title="speed bike"
   price={41000} image="https://cdn.rosebikes.de/cms/cms.67f636591f8fa7.48846031.png?im=Resize=(960)"
    discount="-9%" /> 
           
     </div>
    </>
  )
}

export default App





