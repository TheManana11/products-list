import React from 'react'
import './style.css'

const SinglePorduct = ({ setIsClicked, isClicked, product }) => {
  return (
    <>
    {
      isClicked && <div className='single-container'>
      <div className='single-product-container'>
        <p className='icon' onClick={() => setIsClicked(false)}>X</p>
          <img src={product.images[0]} alt="product-image" />
          <div className="product-content">
            <h1>{product.title}</h1>
            <h2>#{product.category.name}</h2>
            <p>{product.description}</p>
            <p>${product.price}</p>
          </div>
        </div>  
      </div>
    }
    </>
  )
}

export default SinglePorduct