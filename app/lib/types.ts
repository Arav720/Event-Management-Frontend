export type UserRole = "user" | "organizer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  joinedDate: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  endTime: string;
  location: string;
  category: EventCategory;
  image: string;
  price: number;
  capacity: number;
  registered: number;
  organizerId: string;
  organizerName: string;
  status: "upcoming" | "ongoing" | "completed" | "cancelled";
  tags: string[];
  isFeatured?: boolean;
}

export interface Registration {
  id: string;
  eventId: string;
  userId: string;
  registeredAt: string;
  status: "confirmed" | "pending" | "cancelled";
  ticketType: string;
}

export type EventCategory =
  | "Technology"
  | "Music"
  | "Business"
  | "Sports"
  | "Art"
  | "Food"
  | "Education"
  | "Health"
  | "Social";

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning";
}
