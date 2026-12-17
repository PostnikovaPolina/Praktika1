import React, { createContext, useState, useContext } from 'react';
import { PLANTS } from '../constants/mockData';

const PlantContext = createContext();

export function PlantProvider({ children }) {
  const [plants, setPlants] = useState(PLANTS);
  return (
    <PlantContext.Provider value={{ plants, setPlants }}>
      {children}
    </PlantContext.Provider>
  );
}

export const usePlants = () => useContext(PlantContext);