import type { itemProps } from "../../types";
import "./style.css";

const Item = ({ product }: itemProps) => {
  const { title, price, thumbnail } = product;
  return (
    <div className="item-conteiner">
      <div className="item-thumbnail">
        <img src={thumbnail} alt={title} className="img-thumbnail"></img>
      </div>
      <div>
        <div className="item-title">
          <strong>{title}</strong>
        </div>
        <div className="item-details">
          <div>
            Price: <strong>{price}</strong>
          </div>
          <div>Qty: 1</div>
        </div>
      </div>
    </div>
  );
};
export { Item };
