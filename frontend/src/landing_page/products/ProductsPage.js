import React from 'react'
import Hero from './Hero'
import LeftSection from './LeftSection'
import RightSection from './RightSection'
import Universe from './Universe'

export default function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection imageUrl="media/kite.png" productName="Kite" 
      productDesripition="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices." 
      tryDemo="Try demo " 
      learnMore="Learn more " 
      googlePlay="" 
      appStore />

      <RightSection imageUrl="\media/console (1).png" productName="Console" 
      productDesripition="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."  
      learnMore="Learn more " 
       />

       <LeftSection imageUrl="media/coin.png" productName="Coin" 
      productDesripition="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices." 
      tryDemo="" 
      learnMore="" 
      googlePlay="" 
      appStore />

      <RightSection imageUrl="\media/Kiteconnect.png" productName="Kite Connect API" 
      productDesripition="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."  
      learnMore="Learn more " 
      />

       <LeftSection imageUrl="media/varsity.png" productName="Varsity mobile" 
      productDesripition="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go." 
      tryDemo="Try demo " 
      learnMore="Learn more " 
      googlePlay="" 
      appStore />
 
 <p className='text-center fs-5 mb-5'>Want to know more about our technology stack? Check out the <a href='' style={{textDecoration:"none"}}>Zerodha.tech</a> blog.</p>
      <Universe />
    </>
  )
}
