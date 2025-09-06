import { WallMessage } from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to handle fetch errors
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorText = await response.text();
    console.error(`HTTP ${response.status}: ${errorText}`);
    throw new Error(`Server returned ${response.status}: ${response.statusText}`);
  }
  return response.json();
};

export const getMessages = async (): Promise<WallMessage[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/wall/messages`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return await handleResponse(response);
  } catch (error) {
    console.error('Failed to fetch messages:', error);
    throw error;
  }
};

export const createMessage = async (name: string, message: string): Promise<WallMessage> => {
  try {
    const response = await fetch(`${API_BASE_URL}/wall/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, message }),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error('Failed to create message:', error);
    throw error;
  }
};

export const likeMessage = async (id: number): Promise<WallMessage> => {
  try {
    const response = await fetch(`${API_BASE_URL}/wall/messages/${id}/like`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return await handleResponse(response);
  } catch (error) {
    console.error('Failed to like message:', error);
    throw error;
  }
};
