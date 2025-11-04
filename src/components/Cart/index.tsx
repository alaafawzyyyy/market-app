import { shopping, dollar } from "../../assets";
import "./style.css";
const Cart = () => {
  return (
    <div className="cart-container" border-green>
      <div className="cart-heading">
        <div>
          <img
            src={shopping}
            alt="shopping-cart-icon"
            className="cart-icon"
          ></img>
        </div>
        <div className="cart-title">Cart</div>
      </div>
      <div className="cart-total">
        Total:
        <div>
          {" "}
          <img src={dollar} alt="dollar-icon" className="dollar-icon" />
        </div>
      </div>
      <div className="cart-item-div"></div>
    </div>
  );
};
export { Cart };
