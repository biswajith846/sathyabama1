import { useState } from 'react';

const Cart = () => {
    const [cart, setCart] = useState([]);

    const product = ["Apple", "Mango", "Banana"];

    const addcart = (item) => {
        setCart([...cart, item]);
    };

    const removecart = (index) => {
        setCart(cart.filter((_, i) => i !== index));
    };

    return (
        <div>
            <h2>Products</h2>

            {product.map((item) => (
                <button
                    key={item}
                    onClick={() => addcart(item)}
                >
                    Add {item}
                </button>
            ))}

            <h2>Cart ({cart.length})</h2>

            <ul>
                {cart.map((item, index) => (
                    <li key={index}>
                        {item}

                        <button
                            onClick={() => removecart(index)}
                        >
                            Remove
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Cart;
