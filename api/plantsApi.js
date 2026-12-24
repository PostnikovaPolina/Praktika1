import { supabase } from './supabase';

// Вход и регистрация через Supabase Auth
export const authWithSupabase = async (email, password, isRegister = false) => {
  if (isRegister) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    return data.user;
  } else {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data.user;
  }
};

// READ: Получить все растения из базы данных
export const fetchPlantsFromDb = async () => {
  const { data, error } = await supabase
    .from('plants')
    .select('*')
    .order('id', { ascending: false });

  if (error) throw error;
  return data;
};

// CREATE: Добавить новое растение в базу данных
export const createPlantInDb = async (newPlant) => {
  const { data, error } = await supabase
    .from('plants')
    .insert([
      {
        name: newPlant.name,
        room: newPlant.room || 'Гостиная',
        status: newPlant.status || 'Полито',
        statusType: newPlant.statusType || 'success',
        schedule: newPlant.schedule || 'Раз в 7 дней',
        lastWatering: 'Сегодня',
        lastSpraying: 'Сегодня',
      },
    ])
    .select();

  if (error) throw error;
  return data[0];
};

// UPDATE: Обновить статус полива/опрыскивания в базе данных
export const updatePlantInDb = async (id, updatedFields) => {
  const { data, error } = await supabase
    .from('plants')
    .update(updatedFields)
    .eq('id', id)
    .select();

  if (error) throw error;
  return data[0];
};

// DELETE: Удалить растение из базы данных
export const deletePlantInDb = async (id) => {
  const { error } = await supabase
    .from('plants')
    .delete()
    .eq('id', id);

  if (error) throw error;
};
