import ProductCard from "./ProductCard";

function ProductList({ onAddToCart }) {
  const products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Phone", price: 800 },
    { id: 3, name: "Headphones", price: 200 },
    { id: 4, name: "Mouse", price: 15 },
    { id: 5, name: 'Television set 43"', price: 600 },
  ];
  return (
    <div>
      <ul>
        {products.map((product, id) => (
          <ProductCard
            key={id}
            name={product.name}
            price={product.price}
            onAddToCart={() => onAddToCart(product)}
          />
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
