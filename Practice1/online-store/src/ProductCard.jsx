function ProductCard(props) {
  return (
    <div className="name-btn">
      <div className="name-price">
        <p>Product Name: {props.name}</p>
        <p>Product Price: ${props.price.toFixed(2)}</p>
      </div>
      <div className="btn">
        <button onClick={props.onAddToCart}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
