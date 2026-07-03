import ProductList from "./ProductList.js";

const Home = () => {
  return (
    <div>
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm text-center">
        <h1 className="display-5 fw-bold">🔴 PokéStore</h1>
        <p className="fs-4 text-muted">Las mejores cartas coleccionables</p>
      </div>
      <ProductList />
    </div>
  );
};

export default Home;
