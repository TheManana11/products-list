import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Product from '../Product/Product';
import SinglePorduct from '../SIngle-Product/SinglePorduct';
import './style.css'

const Products = () => {
const [products, setProducts] = useState([]);
const [product, setProduct] = useState({});
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const [isClicked, setIsClicked] = useState(false);

const fetchProducts = async () => {
    setLoading(true);
    try {
        const response = await axios.get('https://api.escuelajs.co/api/v1/products');
        console.log(response.data);
        setProducts(response.data);
    } catch (error) {
        setError('Error fetching the data, try again later!');
    }finally{
        setLoading(false);
    }
    
}

useEffect(() => {
    fetchProducts();
}, [])

if(loading) return <p>loading ...</p>
if(error) return <p>{error}</p>


return (
    <div className='container'>
        <h1>Products Page</h1>
        <div className="products-container">
            <p><span>{products.length}</span> products</p>
            <div className="products">

            {
                products.map((product, id) => {
                    return <Product id={id} setProducts={setProducts} products={products} product={product} setIsClicked={setIsClicked} setProduct={setProduct} key={product.id} />
                })
            }
            </div>
        </div>

        <SinglePorduct setIsClicked={setIsClicked} isClicked={isClicked} product={product} />
    </div>
)}

export default Products
