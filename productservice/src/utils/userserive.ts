import axios from "axios";

export interface IUserPayload {
  userId: string;
  email: string;
  role?: string;
}

export const validateToken = async (
  token: string
): Promise<IUserPayload> => {
  const url = process.env.AUTH_SERVICE_URL + "/auth/validate-token";

  const response = await axios.post(url, { token });
  return response.data.data;
};
