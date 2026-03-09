import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext'; // 1. Import CartContext
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ProductPage.css';

function ProductPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useContext(CartContext); // 2. Get the addToCart function

    useEffect(() => {
        const fetchProduct = async () => {
            const { data } = await axios.get(`/api/products/${id}`);
            setProduct(data);
        };
        fetchProduct();
    }, [id]);

    if (!product) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <Header />
            <div className="product-page-container">
                <div className="product-page-image">
                    <img src={product.image} alt={product.name} />
                </div>
                <div className="product-page-details">
                    <h1>{product.name}</h1>
                    <p className="price">${product.price}</p>
                    <p className="description">{product.description}</p>
                    {/* 3. Call addToCart when the button is clicked */}
                    <button onClick={() => addToCart(product)} className="btn-add-to-cart">
                      Add to Cart
                    </button>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default ProductPage;