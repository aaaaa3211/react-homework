export type AlertType = "info" | "success" | "warning";
export type UserRole = "admin" | "user" | "guest";

export interface MenuItem {
  id: string;
  label: string;
  link: string;
}

export interface ProductItem {
  id: string;
  title: string;
  price: number;
  description: string;
  isSale: boolean;
  isNew?: boolean;
  stockCount: number;
}

export interface UserProfile {
  username: string;
  isLoggedIn: boolean;
  isOnline: boolean;
  role?: UserRole;
}