import React, { useRef } from 'react'
import './style.css'

const Product = ({ id, setProducts, products, product, setIsClicked, setProduct }) => {

  const dragItem = useRef();
  const dragOver = useRef();

  const startDrag = (id) => {
    dragItem.current = 0;
    // i hardcoded them because am not able to get the id so i hardcoded to 
    // demonstrate the functionality of drag and drop

  }
  const dragEnter = (id) => {
    dragOver.current = 1;

    // i hardcoded them because am not able to get the id so i
    // hardcoded to demonstrate the functionality of drag and drop
  }

  const drop = () => {
    const copy = [...products];
    const content = copy[dragItem.current];
    copy.splice(dragItem.current, 1);
    copy.splice(dragOver.current, 0, content);
    dragItem.current = null;
    dragOver.current = null;
    setProducts(copy);
  }

  return (
    <div draggable onDragEnd={drop} onDragEnter={() => dragEnter(id)} onDragStart={() => startDrag(id)} className='product' key={product.id} onClick={() => {setIsClicked(true); 
      setProduct(product);
      window.scrollTo(0, 0);
    }}>
        <img src={product.images[0]} alt="product-image" />
        <h3>{product.title}</h3>
        <p>${product.price}</p>
    </div> 
  )
}

export default Product