import Products from "./ProductApi";
import "../Style/styling.css"

const Mobile = ({ addTocart }) => {

  // Sirf Mobile category products
  const mobileItems = Products.filter(
    (item) => item.category === "mobile"
  );

  return (

    <div className="container mt-5 pt-5">

      <h2 className="text-center fw-bold mb-5">
        Mobile Products
      </h2>

      <div className="row">

        {mobileItems.map((item) => (

          <div
            className="col-md-3 mb-4"
            key={item.id}
          >

            <div className="card h-100 custom-card">

              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="card-img-top p-3"
                style={{
                  height: "250px",
                  objectFit: "contain"
                }}
              />

              {/* Card Body */}
              <div className="card-body text-center d-flex flex-column">

                <h4 className="fw-bold">
                  {item.title}
                </h4>

                <p className="text-muted">
                  {item.description}
                </p>

                <h5 className="text-success mb-3">
                  ₹ {item.price}
                </h5>

                <button
                  className="btn btn-primary w-50 mx-auto"
                  onClick={() => addTocart(item)}
                >
                  Add To Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
};

export default Mobile;