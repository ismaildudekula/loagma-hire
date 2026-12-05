import axios from "axios";

export class ApiRequestError extends Error {
  readonly status: number | undefined;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
  }
}

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10_000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      return Promise.reject(error);
    }

    const message =
      error.code === "ECONNABORTED" || error.code === "ETIMEDOUT"
        ? "The request timed out. Please try again."
        : error.response
          ? "The request could not be completed. Please try again."
          : "Unable to connect to the hiring service. Please try again.";

    return Promise.reject(new ApiRequestError(message, error.response?.status));
  },
);
