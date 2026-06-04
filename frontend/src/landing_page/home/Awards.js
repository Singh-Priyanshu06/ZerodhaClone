import React from 'react'

function Awards() {
    return ( 
       <div className='container mt-5'>
        <div className='row'>
            <div className='col-6 p-5'>
               <img src='media/largestBroker.svg'/>
            </div>
            <div className='col-6 mt-3'>
              <h1>Largest stock broker in India</h1>
              <p>2+ million Zerodha clients contribute to over 15% of all retail order
            <br/>volumes in India daily br trading and investing in:</p>
            <div className='row mt-5'>
                <div className='col'>
              <ul>
                <li><p>Futures and Options</p></li>
                <li><p>Commondity dertivatives</p></li>
                <li><p>Currency derivatives</p></li>
              </ul>
              </div>
              <div className='col mb-5'>
                <ul>
                <li><p>Stocks & IPOs</p></li>
                <li><p>Direct mutual funds</p></li>
                <li><p>Bonds and Govt. Securities</p></li>
              </ul>
              </div>
              </div>
              <img src='media/pressLogos.png' style={{width:"90%", }}/>
            </div>
        </div>
       </div>
     );
}

export default Awards;