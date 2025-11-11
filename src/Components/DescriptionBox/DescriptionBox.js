import React from 'react'
import './DescriptionBox.css'

export default function DescriptionBox() {
  return (
    <div className='descriptionbox'>
      <div className='descriptionbox-navigator'>
        <div className='descriptionbox-nav-box'>Description</div>
        <div className='descriptionbox-nav-box fade'>Reviews (122)</div>
      </div>

      <div className='descriptionbox-description'>
        <p>
          Our e-commerce platform offers a seamless shopping experience where
          customers can explore a wide range of high-quality products from trusted
          brands. Designed with simplicity and convenience in mind, it allows
          users to easily browse, compare, and purchase their favorite items with
          just a few clicks.
        </p>

        <p>
          Every product is carefully curated and described in detail to help
          shoppers make confident purchasing decisions. With secure payment
          gateways, quick checkout, and reliable delivery, our website ensures a
          smooth and satisfying online shopping journey for every customer.
        </p>
      </div>
    </div>
  )
}
