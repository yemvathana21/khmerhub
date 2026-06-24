export interface Ad {
  id: string;
  title: string;
  price: number;
  pricePeriod?: string; // e.g. "month"
  location: string;
  category: string;
  imageUrl: string;
  timeAgo: string;
  timestamp: number; // For "Recent" sorting (milliseconds ago)
  isPopular: boolean;
  views: number;
  description?: string;
  condition?: "New" | "Like New" | "Used" | "Fair";
  postedBy?: {
    name: string;
    avatar: string;
    verified: boolean;
    phone?: string;
  };
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // Used to map to Lucide icons
  count: number;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}
