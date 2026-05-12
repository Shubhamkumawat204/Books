

const Cart = ({ cart, iQty, decreaseQty, removeItem }) => {

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (

    <div className="container py-5 my-5">

      <h1 className="text-center fw-bold mb-5 text-primary">
        
          Shopping Cart
      </h1>

      {cart.length === 0 && (

        <div className="alert alert-danger text-center fs-4 w-50 mx-auto">
          Cart is Empty
        </div>

      )}

      {cart.map((item) => {

        return (

          <div
            className="card border-3 shadow-lg mb-4 p-4 rounded-5 w-75 mx-auto"
            key={item.id}
          >

            <div className="row align-items-center">

              {/* Product Image */}
              <div className="col-md-3 text-center">

                <img
                  src={item.image}
                  alt=""
                  className="img-fluid rounded-4"
                  style={{
                    height: "200px",
                    objectFit: "contain"
                  }}
                />

              </div>

              {/* Product Details */}
              <div className="col-md-4">

                <h3 className="fw-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-muted">
                  {item.description}
                </p>

                <h4 className="text-success fw-bold">
                  ₹ {item.price}
                </h4>

              </div>

              {/* Quantity */}
              <div className="col-md-3 text-center">

                <h5 className="fw-bold mb-3">
                  Quantity
                </h5>

                <div className="d-flex justify-content-center align-items-center gap-3">

                  <button
                    className="btn btn-danger rounded-circle"
                    onClick={() => decreaseQty(item)}
                  >
                    -
                  </button>

                  <span className="fs-4 fw-bold">
                    {item.qty}
                  </span>

                  <button
                    className="btn btn-success rounded-circle"
                    onClick={() => iQty(item)}
                  >
                    +
                  </button>

                </div>

              </div>

              {/* Remove + Subtotal */}
              <div className="col-md-2 text-center">

                <button
                  className="btn btn-dark rounded-pill px-4 mb-3"
                  onClick={() => removeItem(item)}
                >
                  Remove
                </button>

                <h5 className="fw-bold text-primary">
                  ₹ {item.price * item.qty}
                </h5>

              </div>

            </div>

          </div>

        );

      })}

      {/* Total Price */}

      {cart.length > 0 && (

        <div className="card shadow-lg border-0 p-4 rounded-2 w-75 mx-auto mt-5 ">

          <div className="d-flex justify-content-between align-items-center">

            <h2 className="fw-bold">
              Total Amount
            </h2>

            <h2 className="fw-bold text-success">
              ₹ {totalPrice}
            </h2>

          </div>

        </div>

      )}

    </div>

  );
};

export default Cart;