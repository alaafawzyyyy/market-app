import { useReducer } from "react";
import { Product, Cart } from "./components";
import "./index.css";
import type { StateType } from "./types";
import { productReducer } from "./reducers";

const App = () => {
  const initialState: StateType = {
    products: [],
    cart: [],
  };

  const [state, dispatch] = useReducer(productReducer, initialState);
  return (
    <div className="app-container">
      <div>
        <Product state={state} dispatch={dispatch} />
      </div>
      <div>
        <Cart state={state} dispatch={dispatch} />
      </div>
    </div>
  );
};

export default App;
