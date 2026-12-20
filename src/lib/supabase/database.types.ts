// Generated shape of the database schema.
// Regenerate with `pnpm db:types` after every migration (needs `supabase start`).
// Written by hand for the first two migrations; keep in sync until regenerated.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      skills: {
        Row: {
          id: string;
          title: string;
          summary: string;
          steps: string[];
          duration_minutes: number;
          position: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          summary: string;
          steps?: string[];
          duration_minutes: number;
          position: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          summary?: string;
          steps?: string[];
          duration_minutes?: number;
          position?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      daily_practices: {
        Row: {
          id: string;
          user_id: string;
          skill_id: string;
          practised_on: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          skill_id: string;
          practised_on: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          skill_id?: string;
          practised_on?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "daily_practices_skill_id_fkey";
            columns: ["skill_id"];
            isOneToOne: false;
            referencedRelation: "skills";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
