import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PLANTS } from '../constants/mockData';
import { fetchCareTipsFromApi, createPlantOnApi } from '../api/plantsApi';

// Хранилище пользователя (профиль и авторизация)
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

// Доменное хранилище растений (CRUD + оффлайн-кэш + API)
export const usePlantStore = create(
  persist(
    (set) => ({
      plants: PLANTS,
      apiTips: [],
      isLoading: false,
      error: null,

      // Загрузка списка с имитацией задержки сети + запрос к API
      loadPlantsAndTips: async () => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 400));
          const tips = await fetchCareTipsFromApi();
          set({ apiTips: tips, isLoading: false });
        } catch (err) {
          set({ error: err.message, isLoading: false });
        }
      },

      // Create: добавление нового растения
      addPlant: async (newPlant) => {
        const plantWithId = {
          ...newPlant,
          id: String(Date.now()),
          careHistory: [
            {
              id: String(Date.now()),
              date: 'Сегодня',
              action: 'Добавлено в коллекцию',
              status: 'completed',
            },
          ],
        };
        set((state) => ({ plants: [plantWithId, ...state.plants] }));
        try {
          await createPlantOnApi(plantWithId);
        } catch (_) {}
      },

      // Update: обновление полей растения
      updatePlant: (id, updatedFields) => {
        set((state) => ({
          plants: state.plants.map((p) => (p.id === id ? { ...p, ...updatedFields } : p)),
        }));
      },

      // Delete: удаление растения
      deletePlant: (id) => {
        set((state) => ({
          plants: state.plants.filter((p) => p.id !== id),
        }));
      },

      // Сброс к исходным 30 мок-данным
      resetMockData: () => set({ plants: PLANTS }),
    }),
    {
      name: 'plants-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
