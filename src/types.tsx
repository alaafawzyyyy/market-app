export interface productType {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  qty: number;
}

export interface Props {
  product: productType;
  state: StateType;
  dispatch: React.Dispatch<ActionType>;
  item: productType;
}

export interface CartItemProps {
  item: productType;
  state: StateType;
  dispatch: React.Dispatch<ActionType>;
  handleInc: (id: number) => void;
  handleDec: (id: number) => void;
}

export interface StateType {
  products: productType[];
  cart: productType[];
}

export type ActionType =
  | { type: "ADD_TO_PRODUCT"; payload: productType[] }
  | { type: "ADD_TO_CART"; payload: productType }
  | { type: "REMOVE_FROM_CART"; payload: number }
  | { type: "INCREASE_QTY"; payload: number }
  | { type: "DECREASE_QTY"; payload: number };
