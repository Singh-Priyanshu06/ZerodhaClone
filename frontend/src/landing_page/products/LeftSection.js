import React from 'react'

function LeftSection({imageUrl,productName,productDesripition,tryDemo,learnMore,googlePlay,appStore}) {
  return (
    <div className='container'>
      <div className='row p-5'>
        <div className='col-6 p-5'>
          <img src={imageUrl}/>
        </div>
       
         <div className='col-6 p-5 '>
          <h2 style={{fontSize:"1.5rem",lineHeight:"1.5"}}>{productName}</h2>
          <p className='mt-3'>{productDesripition}</p>
          <div>
          <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo →</a>
          <a href={learnMore} style={{marginLeft:"50px",textDecoration:"none"}}>learn More →</a>
          </div>
          <div className='mt-3'>
          <a href={googlePlay} ><img src="media/googlePlayBadge.svg"/></a>
          <a href={appStore} style={{marginLeft:"20px"}}><img src="media/appstoreBadge.svg"/></a>
          </div>
         </div>
      </div>
    </div>
  )
}

export default LeftSection;
