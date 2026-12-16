export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      appointments: {
        Row: {
          created_at: string;
          ends_at: string;
          id: string;
          patient_name: string;
          patient_user_id: string | null;
          phone: string;
          public_note: string;
          reference: string;
          service_id: string;
          starts_at: string;
          status: string;
          therapist_id: string;
          visit_type: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          ends_at: string;
          id?: string;
          patient_name: string;
          patient_user_id?: string | null;
          phone: string;
          public_note?: string;
          reference?: string;
          service_id: string;
          starts_at: string;
          status?: string;
          therapist_id: string;
          visit_type: string;
        };
        Update: {
          created_at?: string;
          ends_at?: string;
          id?: string;
          patient_name?: string;
          patient_user_id?: string | null;
          phone?: string;
          public_note?: string;
          reference?: string;
          service_id?: string;
          starts_at?: string;
          status?: string;
          therapist_id?: string;
          visit_type?: string;
        };
        Relationships: [
          {
            foreignKeyName: "appointments_patient_user_id_fkey";
            columns: ["patient_user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appointments_service_id_fkey";
            columns: ["service_id"];
            isOneToOne: false;
            referencedRelation: "services";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appointments_therapist_id_fkey";
            columns: ["therapist_id"];
            isOneToOne: false;
            referencedRelation: "therapists";
            referencedColumns: ["id"];
          },
        ];
      };
      audit_logs: {
        Row: {
          action: string;
          actor_id: string | null;
          created_at: string;
          entity_id: string | null;
          id: string;
        };
        ComputedFields: never;
        Insert: {
          action: string;
          actor_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          id?: string;
        };
        Update: {
          action?: string;
          actor_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          id?: string;
        };
        Relationships: [];
      };
      blocked_times: {
        Row: {
          ends_at: string;
          id: string;
          reason: string;
          starts_at: string;
          therapist_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          ends_at: string;
          id?: string;
          reason?: string;
          starts_at: string;
          therapist_id?: string | null;
        };
        Update: {
          ends_at?: string;
          id?: string;
          reason?: string;
          starts_at?: string;
          therapist_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "blocked_times_therapist_id_fkey";
            columns: ["therapist_id"];
            isOneToOne: false;
            referencedRelation: "therapists";
            referencedColumns: ["id"];
          },
        ];
      };
      clinic_settings: {
        Row: {
          key: string;
          value: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          key: string;
          value?: NonNullable<Json>;
        };
        Update: {
          key?: string;
          value?: NonNullable<Json>;
        };
        Relationships: [];
      };
      contact_messages: {
        Row: {
          created_at: string;
          id: string;
          message: string;
          name: string;
          phone: string;
          subject: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          message: string;
          name: string;
          phone: string;
          subject: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          message?: string;
          name?: string;
          phone?: string;
          subject?: string;
        };
        Relationships: [];
      };
      content: {
        Row: {
          body: string;
          category: string;
          consent_confirmed: boolean;
          created_at: string;
          id: string;
          image_url: string;
          kind: string;
          published: boolean;
          reviewed: boolean;
          slug: string;
          summary: string;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          body?: string;
          category?: string;
          consent_confirmed?: boolean;
          created_at?: string;
          id?: string;
          image_url?: string;
          kind: string;
          published?: boolean;
          reviewed?: boolean;
          slug: string;
          summary?: string;
          title: string;
        };
        Update: {
          body?: string;
          category?: string;
          consent_confirmed?: boolean;
          created_at?: string;
          id?: string;
          image_url?: string;
          kind?: string;
          published?: boolean;
          reviewed?: boolean;
          slug?: string;
          summary?: string;
          title?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          full_name: string;
          id: string;
          phone: string;
        };
        ComputedFields: never;
        Insert: {
          full_name?: string;
          id: string;
          phone?: string;
        };
        Update: {
          full_name?: string;
          id?: string;
          phone?: string;
        };
        Relationships: [];
      };
      services: {
        Row: {
          body: string;
          description: string;
          duration_minutes: number;
          id: string;
          image_url: string;
          published: boolean;
          slug: string;
          sort_order: number;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          body?: string;
          description?: string;
          duration_minutes?: number;
          id?: string;
          image_url?: string;
          published?: boolean;
          slug: string;
          sort_order?: number;
          title: string;
        };
        Update: {
          body?: string;
          description?: string;
          duration_minutes?: number;
          id?: string;
          image_url?: string;
          published?: boolean;
          slug?: string;
          sort_order?: number;
          title?: string;
        };
        Relationships: [];
      };
      therapist_services: {
        Row: {
          service_id: string;
          therapist_id: string;
        };
        ComputedFields: never;
        Insert: {
          service_id: string;
          therapist_id: string;
        };
        Update: {
          service_id?: string;
          therapist_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "therapist_services_service_id_fkey";
            columns: ["service_id"];
            isOneToOne: false;
            referencedRelation: "services";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "therapist_services_therapist_id_fkey";
            columns: ["therapist_id"];
            isOneToOne: false;
            referencedRelation: "therapists";
            referencedColumns: ["id"];
          },
        ];
      };
      therapists: {
        Row: {
          active: boolean;
          biography: string;
          full_name: string;
          id: string;
          image_url: string;
          qualifications: string;
          title: string;
          user_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          biography?: string;
          full_name: string;
          id?: string;
          image_url?: string;
          qualifications?: string;
          title?: string;
          user_id?: string | null;
        };
        Update: {
          active?: boolean;
          biography?: string;
          full_name?: string;
          id?: string;
          image_url?: string;
          qualifications?: string;
          title?: string;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "therapists_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      user_roles: {
        Row: {
          role: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          role: string;
          user_id: string;
        };
        Update: {
          role?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      working_hours: {
        Row: {
          break_end: string | null;
          break_start: string | null;
          end_time: string;
          id: string;
          start_time: string;
          therapist_id: string;
          weekday: number;
        };
        ComputedFields: never;
        Insert: {
          break_end?: string | null;
          break_start?: string | null;
          end_time: string;
          id?: string;
          start_time: string;
          therapist_id: string;
          weekday: number;
        };
        Update: {
          break_end?: string | null;
          break_start?: string | null;
          end_time?: string;
          id?: string;
          start_time?: string;
          therapist_id?: string;
          weekday?: number;
        };
        Relationships: [
          {
            foreignKeyName: "working_hours_therapist_id_fkey";
            columns: ["therapist_id"];
            isOneToOne: false;
            referencedRelation: "therapists";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      available_slots: {
        Args: { p_service: string; p_therapist?: string };
        Returns: {
          ends_at: string;
          starts_at: string;
          therapist_id: string;
          therapist_name: string;
        }[];
      };
      cancel_own_appointment: { Args: { p_id: string }; Returns: undefined };
      claim_initial_owner: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      has_clinic_role: { Args: { roles: string[] }; Returns: boolean };
      request_appointment: {
        Args: {
          p_name: string;
          p_note?: string;
          p_phone: string;
          p_service: string;
          p_starts_at: string;
          p_therapist: string;
          p_visit_type: string;
        };
        Returns: string;
      };
      submit_contact: {
        Args: {
          p_message: string;
          p_name: string;
          p_phone: string;
          p_subject: string;
        };
        Returns: undefined;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
