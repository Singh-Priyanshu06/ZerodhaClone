import React from 'react'

function Hero() {
  return (
    <div className='container-fluid border-bottom p-5' style={{backgroundColor:"#bcb3b322",width:"100%"}} >
      <div className='row mb-5' >
        <div className='col'>
        <h1 >Support Portal</h1>
        </div>
        <div className='col'>
         <button class="btn btn-primary" type="submit" style={{width:"100px",marginLeft:"190px",}}>My tickets</button>
         </div>
      </div>
      <div className='row mb- '>
         <form class="d-flex" role="search">
          
      <input class="form-control me-2 p-3" type="search" placeholder="Eg: How do l open mt account, How do i activate F&O..." aria-label="Search"/>
    </form>
      </div>
    </div>
  )
}

export default Hero;