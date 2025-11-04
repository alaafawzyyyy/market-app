import { useEffect, useState } from "react";
import { shopping, dollar } from "../../assets";
import type { CartItemProps } from "../../types";
import { CartItem } from "../CartItem";

import "./style.css";
const Cart = ({ state, dispatch }: CartItemProps) => {
  const { cart } = state;
  const [cartTotal, setCartTotal] = useState(0);

  useEffect(() => {
    let newCartTotal = 0;
    cart.forEach(
      (item) => (newCartTotal = newCartTotal + item.price * item.qty)
    );
    setCartTotal(newCartTotal);
  }, [cart]);

  const handleInc = (id: number) => {
    dispatch({
      type: "INCREASE_QTY",
      payload: id,
    });
  };

  const handleDec = (id: number) => {
    dispatch({
      type: "DECREASE_QTY",
      payload: id,
    });
  };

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
        Total : &nbsp;
        <div>
          {" "}
          <img src={dollar} alt="dollar-icon" className="dollar-icon" />
        </div>
        {cartTotal}
      </div>
      <div className="cart-item-div">
        {cart.map((item) => {
          return (
            <CartItem
              key={item.id}
              state={state}
              dispatch={dispatch}
              item={item}
              handleInc={handleInc}
              handleDec={handleDec}
            />
          );
        })}
      </div>
    </div>
  );
};
export { Cart };
