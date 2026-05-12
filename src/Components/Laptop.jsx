import Products from "./ProductApi";
import "../Style/styling.css"
const Laptop = ({ addTocart }) => {

  // Sirf Laptop category products
  const laptopItems = Products.filter(
    (item) => item.category === "laptop"
  );

  return (

    <div className="container mt-5 pt-5">

      {/* Heading */}
      <h2 className="text-center fw-bold mb-5">
        Laptop Collection
      </h2>

      {/* Row */}
      <div className="row">

        {laptopItems.map((item) => (

          <div
            className="col-md-3 mb-4"
            key={item.id}
          >

            {/* Card */}
            <div className="card h-100 shadow border-1 rounded-4 ">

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

              {/* Body */}
              <div className="card-body d-flex flex-column text-center">

                <h4 className="fw-bold">
                  {item.title}
                </h4>

                <p className="text-muted">
                  {item.description}
                </p>

                <h5 className="text-success fw-bold mb-3">
                  ₹ {item.price}
                </h5>

                {/* Button */}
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

export default Laptop;