import React from 'react'

function Team() {
  return (
     <div className='container'>
            <div className='row p-5 mt-5 mb-5'>
                <h1 className='fs-2 text-center'>People</h1>
            </div>
            <div className='row p-5' style={{ fontSize:"1.2em"}}>
                <div className='col-6 p-5 text-center'>
                    <img src='media/nithinKamath.jpg' style={{ borderRadius: "50%",height: "295px",marginBottom:"10px"}}></img>
                    <h5>Nithin Kamath</h5>
                    <p>Founder, CEO</p>
                </div>
                <div className='col-6 p-5'>
                    <p>
                      Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.
                    </p>
                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                    <p>Playing basketball is his zen.</p>
                    <p>Connect on <a href='' style={{textDecoration:"none"}}>Homepage</a> / <a href='' style={{textDecoration:"none"}}>TradingQnA</a> / <a href='' style={{textDecoration:"none"}}>Twitter</a></p>
                </div>
            </div>
        </div>
  )
}

export default Team;