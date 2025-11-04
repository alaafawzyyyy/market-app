import { Product, Cart } from "./components";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <div>
        <Product />
      </div>
      <div>
        <Cart />
      </div>
    </div>
  );
}

export default App;
