import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './CartPage.css';

function CartPage() {
    // 1. Get updateQuantity from the context
    const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);
    const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    return (
        <>
            <Header />
            <div className="cart-container">
                <h1>Your Shopping Cart</h1>
                {cartItems.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div key={item._id} className="cart-item">
                                <img src={item.image} alt={item.name} />
                                <div className="item-details">
                                    <h3>{item.name}</h3>
                                    <p>${item.price}</p>
                                </div>
                                {/* 2. Add the quantity selector */}
                                <div className="quantity-selector">
                                    <label>Qty:</label>
                                    <input
                                        type="number"
                                        value={item.qty}
                                        onChange={(e) => updateQuantity(item, e.target.value)}
                                        min="1"
                                    />
                                </div>
                                <button onClick={() => removeFromCart(item)} className="btn-remove">
                                    Remove
                                </button>
                            </div>
                        ))}
                        <div className="cart-summary">
                            <h2>Subtotal: ${totalPrice.toFixed(2)}</h2>
                            <button className="btn-checkout">Proceed to Checkout</button>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </>
    );
}
export default CartPage;