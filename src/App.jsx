import "./App.css";
import ProductPage from "./components/ProductPage/ProductPage";
import TeamPage from "./components/TeamPage/TeamPage";

import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("product");

  return (
    <div className="page">
      <div className="tabs">
        <button onClick={() => setPage("product")}>Product Page</button>
        <button onClick={() => setPage("team")}>Team Page</button>
      </div>

      {page === "product" && <ProductPage />}
      {page === "team" && <TeamPage />}
    </div>
  );
}
