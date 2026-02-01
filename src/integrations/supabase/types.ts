export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      project_import_logs: {
        Row: {
          error_details: Json | null
          failed_imports: number
          id: string
          import_data: Json | null
          import_source: string
          imported_at: string
          imported_by: string | null
          projects_count: number
          successful_imports: number
        }
        Insert: {
          error_details?: Json | null
          failed_imports?: number
          id?: string
          import_data?: Json | null
          import_source: string
          imported_at?: string
          imported_by?: string | null
          projects_count?: number
          successful_imports?: number
        }
        Update: {
          error_details?: Json | null
          failed_imports?: number
          id?: string
          import_data?: Json | null
          import_source?: string
          imported_at?: string
          imported_by?: string | null
          projects_count?: number
          successful_imports?: number
        }
        Relationships: []
      }
      projects: {
        Row: {
          amenities: Json
          connectivity: Json | null
          created_at: string
          created_by: string | null
          description: string | null
          developer: string
          developer_overview: string | null
          distance_from_pune: number | null
          fsi: number | null
          id: string
          images: Json
          latitude: number | null
          location: string
          longitude: number | null
          name: string
          plot_sizes: Json
          plot_type: Database["public"]["Enums"]["plot_type"]
          price_per_sqft: number | null
          rera_number: string | null
          rera_verification_details: Json | null
          rera_verification_timestamp: string | null
          rera_verified: boolean
          starting_price: number | null
          status: Database["public"]["Enums"]["project_status"]
          tagline: string | null
          unique_selling_points: string[] | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          amenities?: Json
          connectivity?: Json | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          developer: string
          developer_overview?: string | null
          distance_from_pune?: number | null
          fsi?: number | null
          id?: string
          images?: Json
          latitude?: number | null
          location: string
          longitude?: number | null
          name: string
          plot_sizes?: Json
          plot_type?: Database["public"]["Enums"]["plot_type"]
          price_per_sqft?: number | null
          rera_number?: string | null
          rera_verification_details?: Json | null
          rera_verification_timestamp?: string | null
          rera_verified?: boolean
          starting_price?: number | null
          status?: Database["public"]["Enums"]["project_status"]
          tagline?: string | null
          unique_selling_points?: string[] | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          amenities?: Json
          connectivity?: Json | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          developer?: string
          developer_overview?: string | null
          distance_from_pune?: number | null
          fsi?: number | null
          id?: string
          images?: Json
          latitude?: number | null
          location?: string
          longitude?: number | null
          name?: string
          plot_sizes?: Json
          plot_type?: Database["public"]["Enums"]["plot_type"]
          price_per_sqft?: number | null
          rera_number?: string | null
          rera_verification_details?: Json | null
          rera_verification_timestamp?: string | null
          rera_verified?: boolean
          starting_price?: number | null
          status?: Database["public"]["Enums"]["project_status"]
          tagline?: string | null
          unique_selling_points?: string[] | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      rera_verification_logs: {
        Row: {
          id: string
          project_id: string
          rera_number: string
          verification_response: Json | null
          verification_status: string
          verified_at: string
          verified_by: string | null
        }
        Insert: {
          id?: string
          project_id: string
          rera_number: string
          verification_response?: Json | null
          verification_status: string
          verified_at?: string
          verified_by?: string | null
        }
        Update: {
          id?: string
          project_id?: string
          rera_number?: string
          verification_response?: Json | null
          verification_status?: string
          verified_at?: string
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rera_verification_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "editor" | "viewer"
      plot_type: "na_plot" | "na_land"
      project_status:
        | "draft"
        | "pending_verification"
        | "verified"
        | "live"
        | "suspended"
        | "removed"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "editor", "viewer"],
      plot_type: ["na_plot", "na_land"],
      project_status: [
        "draft",
        "pending_verification",
        "verified",
        "live",
        "suspended",
        "removed",
      ],
    },
  },
} as const
