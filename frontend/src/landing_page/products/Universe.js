import React from 'react'

function Universe() {
  return (
    <div className='container mt-5'>
      <div className='row text-center '>
        <h2>The Zerodha Universe</h2>
        <p className='mt-3 mb-5'>Extend your trading and investment experience even further with our partner platforms</p>

        < div className='col-4 p-3 '>
          <img src="media/smallcaseLogo.png" style={{height:"50px"}}/>
          <p className='text-small text-muted mt-3'>Thematic investing plateform that helps you invest in diversified baskets of stocks on ETFs.</p>
        </div>
        < div className='col-4 p-3'>
          <img src="media/streakLogo.png" style={{height:"50px"}} />
           <p className='text-small text-muted mt-3'>systematic trading platform that allows you to create and backtest strategies without coading</p>
        </div>
        < div className='col-4 p-3'>
          <img src="media/sensibullLogo.svg" style={{height:"50px"}}/>
           <p className='text-small text-muted mt-3'>Optains trading platform that lets you create strategies, analyze position, and examine data points like open interest, Fll/Dll, and more.</p>
        </div>
      </div>
      <div className='row text-center'>
        < div className='col-4 p-3'>
          <img src="media/zerodhaFundhouse.png" style={{height:"50px"}}/>
          <p className='text-small text-muted mt-3'>Assert management</p>
        </div>
        < div className='col-4 p-3'>
          <img src="media/goldenpiLogo.png" style={{height:"50px"}} />
           <p className='text-small text-muted mt-3'>Bonds trading platform</p>
        </div>
        < div className='col-4 p-3'>
          <img src="media/dittoLogo (1).png" style={{height:"50px"}}/>
           <p className='text-small text-muted mt-3'>lnsurence</p>
        </div>
        <button class="btn btn-primary" style={{width:"20%",margin:"0 auto"}}>Sign up for free</button>
      </div>

    </div>
  )
}

export default Universe;