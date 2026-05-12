import "../Style/styling.css"

const Home = ({ Allitems, addTocart }) => {

    const filteredItems = Allitems;
  
    return (
  
      <div className="container mt-5 pt-5">
  
        {/* Heading */}
        <h2 className="text-center fw-bold mb-5 bg-success text-light w-25 mx-auto rounded-4">
          All Products
        </h2>
  
        {/* Product Row */}
        <div className="row">
  
          {filteredItems.map((item) => (
  
            <div
              className="col-md-3 mb-4"
              key={item.id}
            >
  
              {/* Card */}
              <div className="card h-100 border-2 rounded-4 custom-card ">
  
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
  
  export default Home;