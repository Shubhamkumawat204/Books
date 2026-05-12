const Item = ({ store }) => {

    return (
  
      <div className="col-md-4 mb-4">
  
        <div className="card h-100 shadow border-0">
  
          {/* Image */}
          <img
            src={store.image}
            alt={store.name}
            className="card-img-top p-3"
            style={{
              height: "250px",
              objectFit: "contain"
            }}
          />
  
          {/* Card Body */}
          <div className="card-body d-flex flex-column text-center">
  
            <h3 className="fw-bold">
              {store.title}
            </h3>
  
            <p className="badge bg-primary w-50 mx-auto mb-3">
              {store.category}
            </p>
  
            <p className="text-muted">
              {store.description}
            </p>
  
            {/* Footer */}
            <div className="mt-auto">
  
              <h4 className="text-success fw-bold mb-3">
                ₹ {store.price}
              </h4>
  
              <button className="btn btn-dark w-100">
                Add To Cart
              </button>
  
            </div>
  
          </div>
  
        </div>
  
      </div>
  
    );
  };
  
  export default Item;