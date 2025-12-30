import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { readJson, writeJson } from '../lib/storage.js';

const KEY = 'molayo_cart_v1';

const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { productId, qty } = action;
      const next = { ...state.items };
      next[productId] = (next[productId] || 0) + qty;
      return { ...state, items: next };
    }
    case 'SET_QTY': {
      const { productId, qty } = action;
      const next = { ...state.items };
      if (qty <= 0) delete next[productId];
      else next[productId] = qty;
      return { ...state, items: next };
    }
    case 'CLEAR':
      return { ...state, items: {} };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const initial = readJson(KEY, { items: {} });
  const [state, dispatch] = useReducer(reducer, initial);

  const api = useMemo(() => {
    const persist = (nextState) => writeJson(KEY, nextState);

    return {
      items: state.items,
      count: Object.values(state.items).reduce((a, b) => a + b, 0),
      add: (productId, qty = 1) => {
        const nextState = reducer(state, { type: 'ADD', productId, qty });
        persist(nextState);
        dispatch({ type: 'ADD', productId, qty });
      },
      setQty: (productId, qty) => {
        const nextState = reducer(state, { type: 'SET_QTY', productId, qty });
        persist(nextState);
        dispatch({ type: 'SET_QTY', productId, qty });
      },
      clear: () => {
        const nextState = reducer(state, { type: 'CLEAR' });
        persist(nextState);
        dispatch({ type: 'CLEAR' });
      }
    };
  }, [state]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('CartProvider missing');
  return ctx;
}
