import React from "react";

const Product = ({ product }) => {

    const {
        title,
        price,
        description,
        category,
        image
    } = product

  console.log(product);
  return (
    <div>
      <div className="card bg-gray-500 w-96 shadow-sm">
        <figure className="bg-white h-69">
          <img
          className="h-full p-5"
            src={image}
            alt="product image"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>
            $ {price}
          </p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
