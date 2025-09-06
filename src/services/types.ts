export interface WallMessage {
  id: number;
  name: string;
  message: string;
  likes: number;
  createdAt: string;
  timestamp?: Date;
}
