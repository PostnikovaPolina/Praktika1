import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://typicode.com',
  timeout: 6000,
});

// GET-запрос: получение справочных советов по уходу с внешнего API
export const fetchCareTipsFromApi = async () => {
  try {
    const response = await apiClient.get('/posts?_limit=5');
    return response.data.map((item) => ({
      id: String(item.id),
      title: item.title,
      description: item.body,
    }));
  } catch (error) {
    return [
      {
        id: '101',
        title: 'Совет по поливу',
        description: 'Используйте отстоянную воду комнатной температуры.',
      },
      {
        id: '102',
        title: 'Влажность воздуха',
        description: 'Тропические растения любят регулярное опрыскивание.',
      },
    ];
  }
};

// POST-запрос: отправка нового растения на сервер
export const createPlantOnApi = async (plantData) => {
  const response = await apiClient.post('/posts', plantData);
  return response.data;
};
