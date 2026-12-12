import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = url && anonKey ? createClient(url, anonKey) : null;
export const hasSupabase = Boolean(supabase);

export type Building = { id: string; name: string; description: string; map_label: string };
export type Category = { id: string; name: string; description: string };
export type Facility = {
  id: string; name: string; description: string; floor: string;
  building_id: string; category_id: string; building?: Building; category?: Category;
};

export const demoBuildings: Building[] = [
  { id: "b1", name: "Main Hall", description: "Main campus building and student services.", map_label: "Main Hall" },
  { id: "b2", name: "Gym", description: "Sports activities and campus events.", map_label: "Gym" },
  { id: "b3", name: "Annex", description: "Additional offices and learning spaces.", map_label: "Annex" },
];
export const demoCategories: Category[] = [
  { id: "c1", name: "Offices", description: "Administrative and student service offices." },
  { id: "c2", name: "Laboratories", description: "Computer and science laboratories." },
  { id: "c3", name: "Facilities", description: "Shared campus facilities." },
];
export const demoFacilities: Facility[] = [
  { id: "f1", name: "Registrar", description: "Student records and enrollment assistance.", floor: "Ground Floor", building_id: "b1", category_id: "c1" },
  { id: "f2", name: "Cashier", description: "Payment and cashiering services.", floor: "Ground Floor", building_id: "b1", category_id: "c1" },
  { id: "f3", name: "Guidance Office", description: "Student guidance and support services.", floor: "Ground Floor", building_id: "b1", category_id: "c1" },
  { id: "f4", name: "IT Lab 2", description: "Computer laboratory for information technology classes.", floor: "3rd Floor", building_id: "b3", category_id: "c2" },
  { id: "f5", name: "Skygym", description: "Campus sports and fitness facility.", floor: "7th Floor", building_id: "b1", category_id: "c3" },
  { id: "f6", name: "Gym", description: "Sports events and indoor activities.", floor: "Ground Floor", building_id: "b2", category_id: "c3" },
];