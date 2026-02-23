export type LeadStatus = "new" | "qualified" | "fraud";
export type LeadSource = "facebook" | "google" | "organic";

export type Lead = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  source: LeadSource;
  status: LeadStatus;
  createdAt: string;
};

export type LeadFilters = {
  source?: LeadSource;
  status?: LeadStatus;
};

export type LeadUpdate = {
  id: string;
  status: "new" | "qualified" | "fraud";
};

export type CreateLeadDto = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  source: LeadSource;
};
