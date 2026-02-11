// lib/storage.ts

export const getData = (key: string) => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(key) || "[]");
};

export const setData = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};
