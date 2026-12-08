export interface Reward {
  id: number;
  label: string;
  type: "percent" | "fixed" | "free_topping" | "free_item" | "gift";
  value: number;
  probability: number;
  quota: number;
  claimed_count: number;
  color: string;
  is_active: number;
}

export interface Voucher {
  id: number;
  code: string;
  reward_id: number;
  reward_label: string;
  reward_type: Reward["type"];
  reward_value: number;
  visitor_id: string;
  is_redeemed: number;
  redeemed_order_number: string | null;
  expires_at: string;
  created_at: string;
}
