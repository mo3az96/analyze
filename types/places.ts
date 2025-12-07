export interface Place {
  id: string;
  name: string;
  idNumber: string;
  createdAt: string;
  floor: string;
  desc: string;
  isActive: boolean;
}

export type PlaceStatusType = "active" | "inactive";

export interface PlaceDetails {
  name: string;
  idNumber: string;
  createdAt: string;
  floor: string;
  desc: string;
  isActive: boolean;
}
