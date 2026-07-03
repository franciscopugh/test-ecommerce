import { products } from "../data/products.ts";
import ProductCard from "./ProductCard.js";

const ProductList = () => {
  return (
    <section>
      <h2 className="mb-4">
        <span role="img" aria-label="pokeball">⬤</span> Cartas disponibles
      </h2>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {products.map((product) => (
          <div className="col" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;
