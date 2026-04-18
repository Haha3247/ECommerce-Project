import { useState } from "react";

function Cart({ cart, removeFromCart }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("COD");

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = () => {
    if (!address) {
      alert("Please enter delivery address");
      return;
    }
    setOrderPlaced(true);
    setShowCheckout(false);
  };

  return (
    <div className="container mt-4">
      <h3>🛒 Cart</h3>

      {/* ORDER SUCCESS */}
      {orderPlaced && (
        <div className="alert alert-success">
          🎉 Order placed successfully!
        </div>
      )}

      {!orderPlaced && (
        <>
          {/* EMPTY CART */}
          {cart.length === 0 ? (
            <p className="text-muted">Your cart is empty</p>
          ) : (
            <>
              {/* ITEMS */}
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="border p-2 mb-2 d-flex justify-content-between"
                >
                  <span>
                    {item.name} - ₹{item.price}
                  </span>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              {/* TOTAL */}
              <h3 className="text-primary">Total: ₹{total}</h3>

              {/* PROCEED */}
              <button
                className="btn btn-success w-100 mt-3"
                onClick={() => setShowCheckout(true)}
              >
                Proceed to Checkout
              </button>
            </>
          )}

          {/* CHECKOUT FORM */}
          {showCheckout && (
            <div className="mt-4 p-3 border bg-light">
              <h4>🧾 Checkout</h4>

              {/* ADDRESS */}
              <div className="mb-2">
                <label>Delivery Address:</label>
                <textarea
                  className="form-control"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              {/* PAYMENT */}
              <div className="mb-2">
                <label>Payment Method:</label>
                <select
                  className="form-control"
                  value={payment}
                  onChange={(e) => setPayment(e.target.value)}
                >
                  <option value="COD">Cash on Delivery</option>
                  <option value="Card">Credit/Debit Card</option>
                  <option value="UPI">UPI</option>
                </select>
              </div>

              {/* SUMMARY */}
              <h5>Order Summary:</h5>
              {cart.map((item, index) => (
                <div key={index}>
                  {item.name} - ₹{item.price}
                </div>
              ))}

              <h5 className="mt-2">Total: ₹{total}</h5>

              {/* CONFIRM */}
              <button
                className="btn btn-primary w-100 mt-3"
                onClick={handleOrder}
              >
                Place Order
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Cart;