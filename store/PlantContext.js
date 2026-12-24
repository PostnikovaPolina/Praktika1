import React, { createContext, useContext, useEffect } from 'react';
import { usePlantStore } from './usePlantStore';
import {supabase} from '../api/supabase';
const PlantContext = createContext();

export function PlantProvider({ children }) {
  const {
    plants,
    apiTips,
    isLoading,
    loadPlantsAndTips,
    addPlant,
    updatePlant,
    deletePlant,
  } = usePlantStore();

  useEffect(() => {
    loadPlantsAndTips();
  }, []);

  const waterPlant = (id) => {
    const target = plants.find((p) => p.id === id);
    const historyItem = {
      id: String(Date.now()),
      date: 'Сегодня',
      action: 'Полив выполнен',
      status: 'completed',
    };
    updatePlant(id, {
      status: 'Полито',
      statusType: 'success',
      lastWatering: 'Сегодня',
      careHistory: [historyItem, ...(target?.careHistory || [])],
    });
  };

  const sprayPlant = (id) => {
    const target = plants.find((p) => p.id === id);
    const historyItem = {
      id: String(Date.now()),
      date: 'Сегодня',
      action: 'Опрыскивание выполнено',
      status: 'completed',
    };
    updatePlant(id, {
      status: 'Опрыскано',
      statusType: 'info',
      lastSpraying: 'Сегодня',
      careHistory: [historyItem, ...(target?.careHistory || [])],
    });
  };

  return (
    <PlantContext.Provider
      value={{
        plants,
        apiTips,
        isLoading,
        addPlant,
        updatePlant,
        deletePlant,
        waterPlant,
        sprayPlant,
      }}
    >
      {children}
    </PlantContext.Provider>
  );
}

export const usePlants = () => useContext(PlantContext);
