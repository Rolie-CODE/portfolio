import { WallMessage } from "./types";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorText = await response.text();
    console.error(`HTTP ${response.status}: ${errorText}`);
    throw new Error(
      `Server returned ${response.status}: ${response.statusText}`,
    );
  }
  return response.json();
};

type WallMessageResponse = Omit<WallMessage, "createdAt"> & {
  created_at: string;
};

const transformToCamelCase = (data: WallMessageResponse): WallMessage => {
  return {
    id: data.id,
    name: data.name,
    message: data.message,
    likes: data.likes,
    createdAt: data.created_at,
  };
};

const transformArrayToCamelCase = (
  data: WallMessageResponse[],
): WallMessage[] => {
  return data.map((item) => transformToCamelCase(item));
};

export const getMessages = async (): Promise<WallMessage[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/wall/messages`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await handleResponse(response);

    return transformArrayToCamelCase(data);
  } catch (error) {
    console.error("Failed to fetch messages:", error);
    throw error;
  }
};

export const createMessage = async (
  name: string,
  message: string,
): Promise<WallMessage> => {
  try {
    const response = await fetch(`${API_BASE_URL}/wall/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, message }),
    });
    const data = await handleResponse(response);

    return transformToCamelCase(data);
  } catch (error) {
    console.error("Failed to create message:", error);
    throw error;
  }
};

export const likeMessage = async (id: number): Promise<WallMessage> => {
  try {
    const response = await fetch(`${API_BASE_URL}/wall/messages/${id}/like`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await handleResponse(response);

    return transformToCamelCase(data);
  } catch (error) {
    console.error("Failed to like message:", error);
    throw error;
  }
};
