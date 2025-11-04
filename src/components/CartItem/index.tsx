import type { CartItemProps } from "../../types";

import "./style.css";
const CartItem = ({ item, handleDec, handleInc }: CartItemProps) => {
  const { id, title, thumbnail, price, qty } = item;

  return (
    <div className="cart-item-container">
      <div className="cart-item-img">
        <img src={thumbnail} alt={title} className="cart-img-thumbnail"></img>
      </div>
      <div className="cart-item-details">
        <div className="cart-item-title">{title}</div>
        <div className="cart-item-qty">
          <button onClick={() => handleInc(id)}>+</button>
          <div>Qty: &nbsp; {qty}</div>
          <button onClick={() => handleDec(id)}>-</button>
        </div>
        <div className="cart-item-price">Total : &nbsp; {price * qty}</div>
      </div>
    </div>
  );
};
export { CartItem };
