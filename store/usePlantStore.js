import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PLANTS } from '../constants/mockData';
import {supabase} from '../api/supabase';
import {
  fetchPlantsFromDb,
  createPlantInDb,
  updatePlantInDb,
  deletePlantInDb,
} from '../api/plantsApi';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email) => set({ user: { email }, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export const usePlantStore = create(
  persist(
    (set) => ({
      plants: PLANTS,
      isLoading: false,
      error: null,

      loadPlantsAndTips: async () => {
        set({ isLoading: true, error: null });
        try {
          const dbPlants = await fetchPlantsFromDb();
          if (dbPlants && dbPlants.length > 0) {
            const formatted = dbPlants.map((item) => ({
              ...item,
              id: String(item.id),
              photo: require('../assets/monstera.jpg'),
            }));
            set({ plants: formatted, isLoading: false });
          } else {
            set({ isLoading: false });
          }
        } catch (err) {
          set({ error: err.message, isLoading: false });
        }
      },

      addPlant: async (newPlant) => {
        try {
          const created = await createPlantInDb(newPlant);
          const formatted = {
            ...created,
            id: String(created.id),
            photo: newPlant.photo || require('../assets/monstera.jpg'),
          };
          set((state) => ({ plants: [formatted, ...state.plants] }));
        } catch (_) {
          const fallback = { ...newPlant, id: String(Date.now()) };
          set((state) => ({ plants: [fallback, ...state.plants] }));
        }
      },

      updatePlant: async (id, updatedFields) => {
        set((state) => ({
          plants: state.plants.map((p) => (p.id === id ? { ...p, ...updatedFields } : p)),
        }));
        try {
          const { careHistory, ...dbFields } = updatedFields;
          await updatePlantInDb(id, dbFields);
        } catch (_) {}
      },

      deletePlant: async (id) => {
        set((state) => ({
          plants: state.plants.filter((p) => p.id !== id),
        }));
        try {
          await deletePlantInDb(id);
        } catch (_) {}
      },
    }),
    {
      name: 'plants-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
