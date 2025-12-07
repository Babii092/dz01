import ProductHeader from "./ProductHeader";
import ProductDetails from "./ProductDetails";
import ProductFooter from "./ProductFooter";

export default function ProductPage() {
  return (
    <div className="page product-page">
      <ProductHeader />
      <ProductDetails />
      <ProductFooter />
    </div>
  );
}
