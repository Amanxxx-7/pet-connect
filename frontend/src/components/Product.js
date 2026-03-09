import React, { useContext } from 'react'; // 1. Import useContext
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext'; // 2. Import the CartContext
import './Product.css';

function Product({ product }) {
  const { addToCart } = useContext(CartContext); // 3. Get the addToCart function

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} className="product-image" />
      </Link>
      <div className="product-info">
        <Link to={`/product/${product._id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <p className="product-price">${product.price}</p>
        {/* 4. Call addToCart when the button is clicked */}
        <button onClick={() => addToCart(product)} className="btn-add-to-cart">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default Product;