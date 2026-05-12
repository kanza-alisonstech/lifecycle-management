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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      attendance_logs: {
        Row: {
          created_at: string
          created_by: string | null
          employee_name: string | null
          hours_worked: number | null
          id: string
          log_date: string | null
          notes: string | null
          overtime_hours: number | null
          status: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          employee_name?: string | null
          hours_worked?: number | null
          id?: string
          log_date?: string | null
          notes?: string | null
          overtime_hours?: number | null
          status?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          employee_name?: string | null
          hours_worked?: number | null
          id?: string
          log_date?: string | null
          notes?: string | null
          overtime_hours?: number | null
          status?: string | null
        }
        Relationships: []
      }
      broodstock: {
        Row: {
          age_days: number | null
          arrival_date: string | null
          breeding_history: string | null
          code: string
          created_at: string
          created_by: string | null
          health_status: string | null
          id: string
          notes: string | null
          origin: string | null
          source: string | null
          updated_at: string
          weight_g: number | null
        }
        Insert: {
          age_days?: number | null
          arrival_date?: string | null
          breeding_history?: string | null
          code: string
          created_at?: string
          created_by?: string | null
          health_status?: string | null
          id?: string
          notes?: string | null
          origin?: string | null
          source?: string | null
          updated_at?: string
          weight_g?: number | null
        }
        Update: {
          age_days?: number | null
          arrival_date?: string | null
          breeding_history?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          health_status?: string | null
          id?: string
          notes?: string | null
          origin?: string | null
          source?: string | null
          updated_at?: string
          weight_g?: number | null
        }
        Relationships: []
      }
      certifications: {
        Row: {
          cert_name: string
          cert_number: string | null
          cert_type: string | null
          created_at: string
          created_by: string | null
          expiry_date: string | null
          id: string
          issue_date: string | null
          issuing_body: string | null
          notes: string | null
          status: string | null
          updated_at: string
        }
        Insert: {
          cert_name: string
          cert_number?: string | null
          cert_type?: string | null
          created_at?: string
          created_by?: string | null
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_body?: string | null
          notes?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          cert_name?: string
          cert_number?: string | null
          cert_type?: string | null
          created_at?: string
          created_by?: string | null
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_body?: string | null
          notes?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      customers: {
        Row: {
          contact_person: string | null
          country: string | null
          created_at: string
          created_by: string | null
          credit_limit: number | null
          customer_code: string
          email: string | null
          id: string
          name: string
          notes: string | null
          payment_terms: string | null
          phone: string | null
          updated_at: string
        }
        Insert: {
          contact_person?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          credit_limit?: number | null
          customer_code: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          payment_terms?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          contact_person?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          credit_limit?: number | null
          customer_code?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          payment_terms?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      employees: {
        Row: {
          created_at: string
          created_by: string | null
          department: string | null
          email: string | null
          emp_code: string
          full_name: string
          id: string
          joining_date: string | null
          monthly_salary: number | null
          notes: string | null
          phone: string | null
          role: string | null
          status: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          department?: string | null
          email?: string | null
          emp_code: string
          full_name: string
          id?: string
          joining_date?: string | null
          monthly_salary?: number | null
          notes?: string | null
          phone?: string | null
          role?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          department?: string | null
          email?: string | null
          emp_code?: string
          full_name?: string
          id?: string
          joining_date?: string | null
          monthly_salary?: number | null
          notes?: string | null
          phone?: string | null
          role?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      equipment: {
        Row: {
          asset_code: string
          cost: number | null
          created_at: string
          created_by: string | null
          id: string
          last_maintenance: string | null
          location: string | null
          name: string
          next_maintenance: string | null
          notes: string | null
          purchase_date: string | null
          status: string | null
          type: string | null
          updated_at: string
        }
        Insert: {
          asset_code: string
          cost?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          last_maintenance?: string | null
          location?: string | null
          name: string
          next_maintenance?: string | null
          notes?: string | null
          purchase_date?: string | null
          status?: string | null
          type?: string | null
          updated_at?: string
        }
        Update: {
          asset_code?: string
          cost?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          last_maintenance?: string | null
          location?: string | null
          name?: string
          next_maintenance?: string | null
          notes?: string | null
          purchase_date?: string | null
          status?: string | null
          type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      feed_logs: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          feed_type: string | null
          id: string
          log_date: string | null
          medicines: string | null
          notes: string | null
          pond_id: string | null
          quantity_kg: number | null
        }
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          feed_type?: string | null
          id?: string
          log_date?: string | null
          medicines?: string | null
          notes?: string | null
          pond_id?: string | null
          quantity_kg?: number | null
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          feed_type?: string | null
          id?: string
          log_date?: string | null
          medicines?: string | null
          notes?: string | null
          pond_id?: string | null
          quantity_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "feed_logs_pond_id_fkey"
            columns: ["pond_id"]
            isOneToOne: false
            referencedRelation: "ponds"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_entries: {
        Row: {
          amount: number
          category: string | null
          created_at: string
          created_by: string | null
          description: string | null
          entry_date: string | null
          entry_type: string
          id: string
          pond_id: string | null
        }
        Insert: {
          amount: number
          category?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          entry_date?: string | null
          entry_type: string
          id?: string
          pond_id?: string | null
        }
        Update: {
          amount?: number
          category?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          entry_date?: string | null
          entry_type?: string
          id?: string
          pond_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financial_entries_pond_id_fkey"
            columns: ["pond_id"]
            isOneToOne: false
            referencedRelation: "ponds"
            referencedColumns: ["id"]
          },
        ]
      }
      growth_samples: {
        Row: {
          avg_length_cm: number | null
          avg_weight_g: number | null
          created_at: string
          created_by: string | null
          estimated_biomass_kg: number | null
          id: string
          notes: string | null
          pond_id: string | null
          sample_date: string | null
          sample_size: number | null
        }
        Insert: {
          avg_length_cm?: number | null
          avg_weight_g?: number | null
          created_at?: string
          created_by?: string | null
          estimated_biomass_kg?: number | null
          id?: string
          notes?: string | null
          pond_id?: string | null
          sample_date?: string | null
          sample_size?: number | null
        }
        Update: {
          avg_length_cm?: number | null
          avg_weight_g?: number | null
          created_at?: string
          created_by?: string | null
          estimated_biomass_kg?: number | null
          id?: string
          notes?: string | null
          pond_id?: string | null
          sample_date?: string | null
          sample_size?: number | null
        }
        Relationships: []
      }
      harvests: {
        Row: {
          biomass_kg: number | null
          count_per_kg: number | null
          created_at: string
          created_by: string | null
          harvest_date: string | null
          id: string
          notes: string | null
          pond_id: string | null
          size_grade: string | null
          total_weight_kg: number | null
          updated_at: string
        }
        Insert: {
          biomass_kg?: number | null
          count_per_kg?: number | null
          created_at?: string
          created_by?: string | null
          harvest_date?: string | null
          id?: string
          notes?: string | null
          pond_id?: string | null
          size_grade?: string | null
          total_weight_kg?: number | null
          updated_at?: string
        }
        Update: {
          biomass_kg?: number | null
          count_per_kg?: number | null
          created_at?: string
          created_by?: string | null
          harvest_date?: string | null
          id?: string
          notes?: string | null
          pond_id?: string | null
          size_grade?: string | null
          total_weight_kg?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "harvests_pond_id_fkey"
            columns: ["pond_id"]
            isOneToOne: false
            referencedRelation: "ponds"
            referencedColumns: ["id"]
          },
        ]
      }
      hatchery_batches: {
        Row: {
          batch_code: string
          broodstock_id: string | null
          created_at: string
          created_by: string | null
          current_count: number | null
          id: string
          initial_count: number | null
          notes: string | null
          spawning_date: string | null
          stage: string | null
          survival_rate: number | null
          tank_no: string | null
          updated_at: string
        }
        Insert: {
          batch_code: string
          broodstock_id?: string | null
          created_at?: string
          created_by?: string | null
          current_count?: number | null
          id?: string
          initial_count?: number | null
          notes?: string | null
          spawning_date?: string | null
          stage?: string | null
          survival_rate?: number | null
          tank_no?: string | null
          updated_at?: string
        }
        Update: {
          batch_code?: string
          broodstock_id?: string | null
          created_at?: string
          created_by?: string | null
          current_count?: number | null
          id?: string
          initial_count?: number | null
          notes?: string | null
          spawning_date?: string | null
          stage?: string | null
          survival_rate?: number | null
          tank_no?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hatchery_batches_broodstock_id_fkey"
            columns: ["broodstock_id"]
            isOneToOne: false
            referencedRelation: "broodstock"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_items: {
        Row: {
          category: string | null
          created_at: string
          created_by: string | null
          current_stock: number | null
          expiry_date: string | null
          id: string
          item_code: string
          location: string | null
          name: string
          notes: string | null
          reorder_level: number | null
          unit: string | null
          unit_cost: number | null
          updated_at: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          created_by?: string | null
          current_stock?: number | null
          expiry_date?: string | null
          id?: string
          item_code: string
          location?: string | null
          name: string
          notes?: string | null
          reorder_level?: number | null
          unit?: string | null
          unit_cost?: number | null
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          created_by?: string | null
          current_stock?: number | null
          expiry_date?: string | null
          id?: string
          item_code?: string
          location?: string | null
          name?: string
          notes?: string | null
          reorder_level?: number | null
          unit?: string | null
          unit_cost?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      lab_tests: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          pathogen: string | null
          performed_by: string | null
          result: string | null
          sample_source: string | null
          test_code: string
          test_date: string | null
          test_type: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          pathogen?: string | null
          performed_by?: string | null
          result?: string | null
          sample_source?: string | null
          test_code: string
          test_date?: string | null
          test_type?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          pathogen?: string | null
          performed_by?: string | null
          result?: string | null
          sample_source?: string | null
          test_code?: string
          test_date?: string | null
          test_type?: string | null
        }
        Relationships: []
      }
      mortality_logs: {
        Row: {
          action_taken: string | null
          created_at: string
          created_by: string | null
          dead_count: number | null
          id: string
          log_date: string | null
          notes: string | null
          pond_id: string | null
          suspected_cause: string | null
        }
        Insert: {
          action_taken?: string | null
          created_at?: string
          created_by?: string | null
          dead_count?: number | null
          id?: string
          log_date?: string | null
          notes?: string | null
          pond_id?: string | null
          suspected_cause?: string | null
        }
        Update: {
          action_taken?: string | null
          created_at?: string
          created_by?: string | null
          dead_count?: number | null
          id?: string
          log_date?: string | null
          notes?: string | null
          pond_id?: string | null
          suspected_cause?: string | null
        }
        Relationships: []
      }
      nursery_batches: {
        Row: {
          avg_weight_g: number | null
          batch_code: string
          created_at: string
          created_by: string | null
          hatchery_batch_id: string | null
          id: string
          mortality: number | null
          notes: string | null
          pl_count: number | null
          stocking_date: string | null
          tank_no: string | null
          updated_at: string
        }
        Insert: {
          avg_weight_g?: number | null
          batch_code: string
          created_at?: string
          created_by?: string | null
          hatchery_batch_id?: string | null
          id?: string
          mortality?: number | null
          notes?: string | null
          pl_count?: number | null
          stocking_date?: string | null
          tank_no?: string | null
          updated_at?: string
        }
        Update: {
          avg_weight_g?: number | null
          batch_code?: string
          created_at?: string
          created_by?: string | null
          hatchery_batch_id?: string | null
          id?: string
          mortality?: number | null
          notes?: string | null
          pl_count?: number | null
          stocking_date?: string | null
          tank_no?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "nursery_batches_hatchery_batch_id_fkey"
            columns: ["hatchery_batch_id"]
            isOneToOne: false
            referencedRelation: "hatchery_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      ponds: {
        Row: {
          area_hectare: number | null
          created_at: string
          created_by: string | null
          expected_harvest: string | null
          id: string
          notes: string | null
          pond_code: string
          status: string | null
          stocked_count: number | null
          stocking_date: string | null
          updated_at: string
        }
        Insert: {
          area_hectare?: number | null
          created_at?: string
          created_by?: string | null
          expected_harvest?: string | null
          id?: string
          notes?: string | null
          pond_code: string
          status?: string | null
          stocked_count?: number | null
          stocking_date?: string | null
          updated_at?: string
        }
        Update: {
          area_hectare?: number | null
          created_at?: string
          created_by?: string | null
          expected_harvest?: string | null
          id?: string
          notes?: string | null
          pond_code?: string
          status?: string | null
          stocked_count?: number | null
          stocking_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      processing_batches: {
        Row: {
          created_at: string
          created_by: string | null
          export_docs: string | null
          grade_size: string | null
          harvest_id: string | null
          id: string
          lot_no: string
          notes: string | null
          output_kg: number | null
          pack_type: string | null
          process_date: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          export_docs?: string | null
          grade_size?: string | null
          harvest_id?: string | null
          id?: string
          lot_no: string
          notes?: string | null
          output_kg?: number | null
          pack_type?: string | null
          process_date?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          export_docs?: string | null
          grade_size?: string | null
          harvest_id?: string | null
          id?: string
          lot_no?: string
          notes?: string | null
          output_kg?: number | null
          pack_type?: string | null
          process_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "processing_batches_harvest_id_fkey"
            columns: ["harvest_id"]
            isOneToOne: false
            referencedRelation: "harvests"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
        }
        Relationships: []
      }
      purchase_orders: {
        Row: {
          created_at: string
          created_by: string | null
          expected_delivery: string | null
          id: string
          item: string | null
          notes: string | null
          order_date: string | null
          po_number: string
          quantity: number | null
          status: string | null
          supplier_name: string | null
          total_amount: number | null
          unit_price: number | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          expected_delivery?: string | null
          id?: string
          item?: string | null
          notes?: string | null
          order_date?: string | null
          po_number: string
          quantity?: number | null
          status?: string | null
          supplier_name?: string | null
          total_amount?: number | null
          unit_price?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          expected_delivery?: string | null
          id?: string
          item?: string | null
          notes?: string | null
          order_date?: string | null
          po_number?: string
          quantity?: number | null
          status?: string | null
          supplier_name?: string | null
          total_amount?: number | null
          unit_price?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      sales: {
        Row: {
          buyer_country: string | null
          buyer_name: string
          created_at: string
          created_by: string | null
          id: string
          invoice_no: string
          notes: string | null
          processing_batch_id: string | null
          quantity_kg: number | null
          sale_date: string | null
          shipment_status: string | null
          total_amount: number | null
          tracking_no: string | null
          unit_price: number | null
          updated_at: string
        }
        Insert: {
          buyer_country?: string | null
          buyer_name: string
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_no: string
          notes?: string | null
          processing_batch_id?: string | null
          quantity_kg?: number | null
          sale_date?: string | null
          shipment_status?: string | null
          total_amount?: number | null
          tracking_no?: string | null
          unit_price?: number | null
          updated_at?: string
        }
        Update: {
          buyer_country?: string | null
          buyer_name?: string
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_no?: string
          notes?: string | null
          processing_batch_id?: string | null
          quantity_kg?: number | null
          sale_date?: string | null
          shipment_status?: string | null
          total_amount?: number | null
          tracking_no?: string | null
          unit_price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_processing_batch_id_fkey"
            columns: ["processing_batch_id"]
            isOneToOne: false
            referencedRelation: "processing_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      shipments: {
        Row: {
          carrier: string | null
          container_no: string | null
          created_at: string
          created_by: string | null
          destination: string | null
          dispatch_date: string | null
          eta: string | null
          id: string
          invoice_no: string | null
          notes: string | null
          origin: string | null
          shipment_no: string
          status: string | null
          temperature_c: number | null
          updated_at: string
        }
        Insert: {
          carrier?: string | null
          container_no?: string | null
          created_at?: string
          created_by?: string | null
          destination?: string | null
          dispatch_date?: string | null
          eta?: string | null
          id?: string
          invoice_no?: string | null
          notes?: string | null
          origin?: string | null
          shipment_no: string
          status?: string | null
          temperature_c?: number | null
          updated_at?: string
        }
        Update: {
          carrier?: string | null
          container_no?: string | null
          created_at?: string
          created_by?: string | null
          destination?: string | null
          dispatch_date?: string | null
          eta?: string | null
          id?: string
          invoice_no?: string | null
          notes?: string | null
          origin?: string | null
          shipment_no?: string
          status?: string | null
          temperature_c?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          address: string | null
          category: string | null
          contact_person: string | null
          created_at: string
          created_by: string | null
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          rating: number | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          category?: string | null
          contact_person?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          rating?: number | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          category?: string | null
          contact_person?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          rating?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      water_quality_logs: {
        Row: {
          ammonia: number | null
          created_at: string
          created_by: string | null
          do_mg_l: number | null
          id: string
          log_date: string | null
          notes: string | null
          ph: number | null
          pond_id: string | null
          salinity: number | null
          temperature_c: number | null
        }
        Insert: {
          ammonia?: number | null
          created_at?: string
          created_by?: string | null
          do_mg_l?: number | null
          id?: string
          log_date?: string | null
          notes?: string | null
          ph?: number | null
          pond_id?: string | null
          salinity?: number | null
          temperature_c?: number | null
        }
        Update: {
          ammonia?: number | null
          created_at?: string
          created_by?: string | null
          do_mg_l?: number | null
          id?: string
          log_date?: string | null
          notes?: string | null
          ph?: number | null
          pond_id?: string | null
          salinity?: number | null
          temperature_c?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "water_quality_logs_pond_id_fkey"
            columns: ["pond_id"]
            isOneToOne: false
            referencedRelation: "ponds"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
