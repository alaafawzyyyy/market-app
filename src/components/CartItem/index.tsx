import "./style.css";
const cartItem = () => {
  return (
    <div className="cart-item-container">
      <div className="cart-item-img">
        <img src="" alt="" className="cart-item-thumbnail"></img>
      </div>
      <div className="cart-item-details">
        <div className="cart-item-title"></div>
        <div className="cart-item-qty">
          <button>+</button>
          <div>Qty</div>
          <button>-</button>
        </div>
        <div className="cart-item-price">Total</div>
      </div>
    </div>
  );
};
export default cartItem;
