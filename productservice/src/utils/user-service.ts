import axios from "axios";

export const validateToken = async (token: string) => {
  const url = process.env.AUTH_SERVICE_URL + "/auth/validate-token";

  const response = await axios.post(url, { token });
  return response.data.data; 
};
