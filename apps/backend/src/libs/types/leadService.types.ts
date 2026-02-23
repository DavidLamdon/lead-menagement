export type LeadRow = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  source: "facebook" | "google" | "organic";
  status: "new" | "qualified" | "fraud";
  created_at: Date;
};
