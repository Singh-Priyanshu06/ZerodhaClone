import React from 'react'

function RightSection({imageUrl,productName,productDesripition,learnMore}) {
  return (
   <div className='container'>
      <div className='row p-5'>
         < div className='col-6 mt-5 p-5'>
            <h2 style={{fontSize:"1.5rem",lineHeight:"1.5"}}>{productName}</h2>
          <p className='mt-3'>{productDesripition}</p>
          <div>
          <a href={learnMore} style={{marginLeft:"50px",textDecoration:"none"}}>learn More →</a>
          </div>
         </div>
          < div className='col-6'>
           <img src={imageUrl}/>
          </div>
       
          </div>
         </div>
    
    
  )
}

export default RightSection;