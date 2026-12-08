export interface Payment {
  id: number;
  order_id: number;
  method: string;
  amount: number;
  status: "pending" | "submitted" | "verified" | "rejected";
  payer_note: string | null;
  verified_at: string | null;
  created_at: string;
}
