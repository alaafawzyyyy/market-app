import type { ActionType, StateType } from "../types";

const productReducer = (state: StateType, action: ActionType): StateType => {
  switch (action.type) {
    case "ADD_TO_PRODUCT":
      return { ...state, products: action.payload };

    case "ADD_TO_CART":
      return { ...state, cart: [...state.cart, { ...action.payload, qty: 1 }] };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: [...state.cart.filter((item) => item.id !== action.payload)],
      };

    case "INCREASE_QTY": {
      const cart_item_inc = state.cart.find(
        (item) => item.id === action.payload
      );
      if (cart_item_inc) {
        cart_item_inc.qty += 1;
        return { ...state, cart: [...state.cart] };
      }
      return state;
    }

    case "DECREASE_QTY": {
      const cart_item_dec = state.cart.find(
        (item) => item.id === action.payload
      );
      if (cart_item_dec)
        if (cart_item_dec.qty === 1) {
          return {
            ...state,
            cart: [...state.cart.filter((item) => item.id !== action.payload)],
          };
        } else {
          cart_item_dec.qty = cart_item_dec.qty - 1;
          return { ...state, cart: [...state.cart] };
        }
      return state;
    }

    default:
      return state;
  }
};
export { productReducer };
