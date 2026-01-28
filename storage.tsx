export const getData = (key: string, defaultValue: any) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const setData = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};
