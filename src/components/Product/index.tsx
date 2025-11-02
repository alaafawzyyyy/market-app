import "./style.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { Item } from "../Item/index";
import type { productType } from "../../types";

const Product = () => {
  const [products, setProducts] = useState<productType[]>([]);

  const fetchProduct = async () => {
    const res = await axios.get("https://dummyjson.com/products");
    setProducts(res.data.products);
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div className="product-container">
      {products.map((product) => {
        return <Item key={product.id} product={product} />;
      })}
    </div>
  );
};
export { Product };
