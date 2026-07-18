export type UserRole = "owner" | "security_head" | "viewer";

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
  fcm_token: string | null;
  property_label: string | null;
}
