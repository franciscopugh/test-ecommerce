import { useState } from "react";
import { CarritoProvider, useCarritoContext } from "./context/CartContext.tsx";
import Home from "./components/Home.tsx";
import Cart from "./components/Cart.tsx";
import Contact from "./components/Contact.tsx";

type Page = "home" | "cart" | "contact";

const NavBar = ({ page, setPage }: { page: Page; setPage: (p: Page) => void }) => {
  const { getItemQuantity } = useCarritoContext();

  const linkClass = (p: Page) => `nav-link${page === p ? " active fw-bold" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div className="container">
        <button
          className="navbar-brand btn btn-link text-white text-decoration-none fs-3 p-0"
          onClick={() => setPage("home")}
        >
          🔴 PokéStore
        </button>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <button className={`btn btn-link ${linkClass("home")}`} onClick={() => setPage("home")}>
                Inicio
              </button>
            </li>
            <li className="nav-item">
              <button className={`btn btn-link ${linkClass("contact")}`} onClick={() => setPage("contact")}>
                Contacto
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`btn btn-outline-light position-relative ${page === "cart" ? "active" : ""}`}
                onClick={() => setPage("cart")}
              >
                🛒 Carrito
                {getItemQuantity() > 0 && (
                  <span className="badge rounded-pill bg-danger ms-2">
                    {getItemQuantity()}
                  </span>
                )}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

const AppContent = () => {
  const [page, setPage] = useState<Page>("home");

  return (
    <>
      <NavBar page={page} setPage={setPage} />
      <main className="container pb-5">
        {page === "home" && <Home/>}
        {page === "cart" && <Cart onContinueShopping={() => setPage("home")} />}
        {page === "contact" && <Contact />}
      </main>
      <footer className="bg-dark text-light text-center py-3 mt-auto">
        <small>© {new Date().getFullYear()} PokéStore · Las mejores cartas coleccionables</small>
      </footer>
    </>
  );
};

const App = () => {
  return (
    <CarritoProvider>
      <AppContent />
    </CarritoProvider>
  );
};

export default App;
