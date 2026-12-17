import { PLANTS } from '../constants/mockData';

export const fetchPlants = async () => {
  return new Promise((resolve) => setTimeout(() => resolve(PLANTS), 500));
};