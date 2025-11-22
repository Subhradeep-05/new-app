import "./product.css";

function Product(prop) {
  return (
    <div class="Product">
      <h3>{prop.title}</h3>
      <h5>Product Description</h5>
    </div>
  );
}

export default Product;
