import { createContext, useContext, useReducer } from 'react';

const VehiclesContext = createContext();

const initialState = {
  inventory: [
    { id: crypto.randomUUID(), marca: 'Toyota',  modelo: 'Corolla', anio: 2020, precio: 12500000, descripcion: 'Sedán confiable, único dueño.' },
    { id: crypto.randomUUID(), marca: 'Hyundai', modelo: 'Tucson',  anio: 2019, precio: 14500000, descripcion: 'SUV familiar, mantenciones al día.' },
    { id: crypto.randomUUID(), marca: 'Mazda',   modelo: '3',       anio: 2021, precio: 15900000, descripcion: '2.0 Skyactiv, cámara retroceso.' },
  ],
  wishlist: []
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return { ...state, inventory: [...state.inventory, { ...action.payload, id: crypto.randomUUID() }] };
    case 'MARK_WISHLIST': {
      const item = state.inventory.find(v => v.id === action.id);
      if (!item) return state;
      return {
        ...state,
        inventory: state.inventory.filter(v => v.id !== action.id),
        wishlist: [...state.wishlist, item],
      };
    }
    case 'UNMARK_WISHLIST': {
      const item = state.wishlist.find(v => v.id === action.id);
      if (!item) return state;
      return {
        ...state,
        wishlist: state.wishlist.filter(v => v.id !== action.id),
        inventory: [...state.inventory, item],
      };
    }
    default:
      return state;
  }
}

export function VehiclesProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const addVehicle = v => dispatch({ type: 'ADD', payload: v });
  const markWishlist = id => dispatch({ type: 'MARK_WISHLIST', id });
  const unmarkWishlist = id => dispatch({ type: 'UNMARK_WISHLIST', id });

  return (
    <VehiclesContext.Provider value={{ state, addVehicle, markWishlist, unmarkWishlist }}>
      {children}
    </VehiclesContext.Provider>
  );
}

export const useVehicles = () => useContext(VehiclesContext);
