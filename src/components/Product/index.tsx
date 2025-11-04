import "./style.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { Item } from "../Item/index";
import type { Props, productType } from "../../types";

const Product = ({ state, dispatch }: Props) => {
  const [products, setProducts] = useState<productType[]>([]);

  const fetchProduct = async () => {
    const res = await axios.get("https://dummyjson.com/products");
    setProducts(res.data.products);
    dispatch({
      type: "ADD_TO_PRODUCT",
      payload: res.data.products,
    });
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div className="product-container">
      {products.map((product) => {
        return (
          <Item
            key={product.id}
            product={product}
            state={state}
            dispatch={dispatch}
          />
        );
      })}
    </div>
  );
};
export { Product };
