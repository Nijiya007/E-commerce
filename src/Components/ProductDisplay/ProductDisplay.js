import React, { useContext, useState } from 'react';
import './ProductDisplay.css';
import star_icon from '../Assets/star_icon.png';
import star_dull_icon from '../Assets/star_dull_icon.png';
import { ShopContext } from '../../Context/ShopContext';

export const ProductDisplay = ({ product }) => {
  const [mainImage, setMainImage] = useState(product.image);
  const { addToCart } = useContext(ShopContext);

  return (
    <div className='productdisplay'>
      <div className='productdisplay-left'>
        <div className='productdisplay-img-list'>
          {[1, 2, 3, 4].map((_, i) => (
            <img
              key={i}
              src={product.image}
              alt=''
              onClick={() => setMainImage(product.image)}
            />
          ))}
        </div>
        <div className='productdisplay-img'>
          <img className='productdisplay-main-img' src={mainImage} alt='' />
        </div>
      </div>

      <div className='productdisplay-right'>
        <h1>{product.name}</h1>

        <div className='productdisplay-right-star'>
          {[1, 2, 3, 4].map((_, i) => (
            <img src={star_icon} alt='star' key={i} />
          ))}
          <img src={star_dull_icon} alt='dull star' />
          <p>122 reviews</p>
        </div>

        <div className='productdisplay-right-prices'>
          <div className='old-price'>${product.old_price}</div>
          <div className='new-price'>${product.new_price}</div>
        </div>

        <div className='productdisplay-right-description'>
          <p>
            This <strong>{product.name}</strong> is made from high-quality materials
            and designed for lasting comfort and modern style.
          </p>
        </div>

        <div className='productdisplay-right-size'>
          <h3>Select Size</h3>
          <div className='sizes'>
            {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <div key={size}>{size}</div>
            ))}
          </div>
        </div>

        <button onClick={() => addToCart(product.id)} className='add-to-cart'>
          Add to Cart
        </button>

        <div className='productdisplay-meta'>
          <p>
            <span>Category:</span> Men, Jacket
          </p>
          <p>
            <span>Tags:</span> Fashion, Trending, Winter
          </p>
        </div>
      </div>
    </div>
  );
};
