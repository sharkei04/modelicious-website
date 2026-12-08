export interface Review {
  id: number;
  order_number: string;
  customer_name: string;
  rating: number;
  comment: string;
  aspects: string;
  is_approved: number;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  contact: string;
  category: string;
  message: string;
  status: "new" | "read" | "replied";
  created_at: string;
}

export interface SiteSettings {
  instagram: string;
  whatsapp: string;
  location: string;
  opening_hours: string;
  spin_campaign_active: string;
  spin_max_per_user: string;
}
