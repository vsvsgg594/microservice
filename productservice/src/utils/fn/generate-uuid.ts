export const generateUUID = (): string => {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let res = "";

  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    res += chars[randomIndex];
  }

  return res;
};
