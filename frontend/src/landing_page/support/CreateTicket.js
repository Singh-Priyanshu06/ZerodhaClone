import React from 'react'

function CreateTicket() {
  return (
    <div className='container p-5'>
      <div className='row'>
        <h1>To create a ticket, select a relevant topic</h1>
      </div>
      <div className='row mt-5'>
        <div className='col p-5'>
          <h4 className='mb-5'><i class="fa-solid fa-circle-plus fs-1x"></i> Account Opening</h4>
          <a href='' style={{textDecoration:"none"}}><p>Online Account</p></a>             
          <a href='' style={{textDecoration:"none"}}><p>Offline Account Opening</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Company, Partnership and HUF Account Opening</p></a>
          <a href='' style={{textDecoration:"none"}}><p>NRI Account Opening</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Charge at Zerodha</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Zerodha IDFC FIRST Bank 3-in 1 Account</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Getting Started</p></a>
        </div>
         <div className='col p-5'>
          <h4 className='mb-5'><i class="fa-solid fa-circle-user"></i> Your Zerodha Account</h4>
          <a href='' style={{textDecoration:"none"}}><p>Login Credentials</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Account Modification and Segment Addition</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Account Modification and Segment Addition</p></a>
          <a href='' style={{textDecoration:"none"}}><p> DP ID and bank details</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Your Profile</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Transfer and conversion of shares</p></a>
         </div>
          <div className='col p-5'>
             <h4 className='mb-5'><i class="fa-solid fa-chart-column"></i> Your Zerodha Account</h4>
          <a href='' style={{textDecoration:"none"}}><p>Margin/leverage, Product and Order types</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Kite Web and Mobile</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Trading FAQs</p></a>
          <a href='' style={{textDecoration:"none"}}><p> Corporate Actions</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Sentinel</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Kite API</p></a>
          </div>
          <div className='row mt-5'>
            <div className='col p-5'>
               <h4 className='mb-5'><i class="fa-regular fa-credit-card"></i> Funds</h4>
          <a href='' style={{textDecoration:"none"}}><p>Adding Funds</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Fund Withdrawal</p></a>
          <a href='' style={{textDecoration:"none"}}><p>eMandates</p></a>
            </div>
             <div className='col p-5'>
          <h4 className='mb-5'><i class="fa-brands fa-xbox"></i> Console</h4>
          <a href='' style={{textDecoration:"none"}}><p>Reports</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Ledger</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Portfolio</p></a>
             </div>
              <div className='col p-5'>
          <h4 className='mb-5'><i class="fa-solid fa-coins"></i> Coin</h4>
          <a href='' style={{textDecoration:"none"}}><p>Understanding Mutual Funds</p></a>
          <a href='' style={{textDecoration:"none"}}><p>About Coin</p></a>
          <a href='' style={{textDecoration:"none"}}><p>Buying and Selling through Coin</p></a>
              </div>
          </div>
      </div>
    </div>
  )
}

export default CreateTicket;