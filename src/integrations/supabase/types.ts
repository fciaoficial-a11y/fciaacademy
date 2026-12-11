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
      achievements: {
        Row: {
          code: string
          created_at: string
          description: string
          icon: string
          id: string
          sort_order: number
          title: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          description: string
          icon?: string
          id?: string
          sort_order?: number
          title: string
          xp_reward?: number
        }
        Update: {
          code?: string
          created_at?: string
          description?: string
          icon?: string
          id?: string
          sort_order?: number
          title?: string
          xp_reward?: number
        }
        Relationships: []
      }
      bonus_allocations: {
        Row: {
          allocated_at: string
          bonus_type: string
          campaign_id: string
          course_id: string
          id: string
          payment_id: string
          position: number
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allocated_at?: string
          bonus_type: string
          campaign_id: string
          course_id: string
          id?: string
          payment_id: string
          position: number
          status?: string
          user_id: string
        }
        Update: {
          allocated_at?: string
          bonus_type?: string
          campaign_id?: string
          course_id?: string
          id?: string
          payment_id?: string
          position?: number
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bonus_allocations_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "bonus_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bonus_allocations_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bonus_allocations_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      bonus_campaigns: {
        Row: {
          allocated_count: number
          bonus_target: string
          bonus_type: string
          created_at: string
          ends_at: string | null
          id: string
          is_active: boolean
          max_allocations: number
          name: string
          slug: string
          starts_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allocated_count?: number
          bonus_target: string
          bonus_type: string
          created_at?: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          max_allocations?: number
          name: string
          slug: string
          starts_at?: string
          updated_at?: string
        }
        Update: {
          allocated_count?: number
          bonus_target?: string
          bonus_type?: string
          created_at?: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          max_allocations?: number
          name?: string
          slug?: string
          starts_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bonus_campaigns_bonus_target_fkey"
            columns: ["bonus_target"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      bonus_downloads: {
        Row: {
          bonus_id: string
          downloaded_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bonus_id: string
          downloaded_at?: string
          id?: string
          user_id: string
        }
        Update: {
          bonus_id?: string
          downloaded_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bonus_downloads_bonus_id_fkey"
            columns: ["bonus_id"]
            isOneToOne: false
            referencedRelation: "course_bonuses"
            referencedColumns: ["id"]
          },
        ]
      }
      certificate_settings: {
        Row: {
          auto_issue: boolean
          body_template: string
          certificate_title: string
          cnpj: string | null
          id: number
          institution_name: string
          issuer_name: string
          issuer_role: string
          legal_footer: string
          legal_name: string
          logo_url: string | null
          min_score: number
          signature_image_url: string | null
          template_key: string
          updated_at: string
          validation_base_url: string
        }
        ComputedFields: never
        Insert: {
          auto_issue?: boolean
          body_template?: string
          certificate_title?: string
          cnpj?: string | null
          id?: number
          institution_name?: string
          issuer_name?: string
          issuer_role?: string
          legal_footer?: string
          legal_name?: string
          logo_url?: string | null
          min_score?: number
          signature_image_url?: string | null
          template_key?: string
          updated_at?: string
          validation_base_url?: string
        }
        Update: {
          auto_issue?: boolean
          body_template?: string
          certificate_title?: string
          cnpj?: string | null
          id?: number
          institution_name?: string
          issuer_name?: string
          issuer_role?: string
          legal_footer?: string
          legal_name?: string
          logo_url?: string | null
          min_score?: number
          signature_image_url?: string | null
          template_key?: string
          updated_at?: string
          validation_base_url?: string
        }
        Relationships: []
      }
      certificates: {
        Row: {
          completion_date: string | null
          course_id: string
          course_title_snapshot: string | null
          id: string
          issued_at: string
          pdf_url: string | null
          revoked_at: string | null
          status: string
          student_name_snapshot: string | null
          user_id: string
          validation_code: string
          verification_url: string | null
          workload_hours_snapshot: number | null
        }
        ComputedFields: never
        Insert: {
          completion_date?: string | null
          course_id: string
          course_title_snapshot?: string | null
          id?: string
          issued_at?: string
          pdf_url?: string | null
          revoked_at?: string | null
          status?: string
          student_name_snapshot?: string | null
          user_id: string
          validation_code?: string
          verification_url?: string | null
          workload_hours_snapshot?: number | null
        }
        Update: {
          completion_date?: string | null
          course_id?: string
          course_title_snapshot?: string | null
          id?: string
          issued_at?: string
          pdf_url?: string | null
          revoked_at?: string | null
          status?: string
          student_name_snapshot?: string | null
          user_id?: string
          validation_code?: string
          verification_url?: string | null
          workload_hours_snapshot?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "certificates_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_bonuses: {
        Row: {
          course_id: string
          cover_url: string | null
          created_at: string
          description: string
          id: string
          is_published: boolean
          pdf_path: string | null
          slug: string
          sort_order: number
          subtitle: string | null
          title: string
          updated_at: string
          value_label: string | null
        }
        ComputedFields: never
        Insert: {
          course_id: string
          cover_url?: string | null
          created_at?: string
          description: string
          id?: string
          is_published?: boolean
          pdf_path?: string | null
          slug: string
          sort_order?: number
          subtitle?: string | null
          title: string
          updated_at?: string
          value_label?: string | null
        }
        Update: {
          course_id?: string
          cover_url?: string | null
          created_at?: string
          description?: string
          id?: string
          is_published?: boolean
          pdf_path?: string | null
          slug?: string
          sort_order?: number
          subtitle?: string | null
          title?: string
          updated_at?: string
          value_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_bonuses_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          allow_pdf_download: boolean
          certificate_enabled: boolean
          cover_url: string | null
          created_at: string
          delivery_url: string | null
          description: string
          duration_minutes: number
          full_pdf_path: string | null
          id: string
          is_free: boolean
          is_published: boolean
          level: string
          price: number
          product_type: string
          slug: string
          sort_order: number
          title: string
          track_id: string
          updated_at: string
          workload_hours: number
        }
        ComputedFields: never
        Insert: {
          allow_pdf_download?: boolean
          certificate_enabled?: boolean
          cover_url?: string | null
          created_at?: string
          delivery_url?: string | null
          description: string
          duration_minutes?: number
          full_pdf_path?: string | null
          id?: string
          is_free?: boolean
          is_published?: boolean
          level?: string
          price?: number
          product_type?: string
          slug: string
          sort_order?: number
          title: string
          track_id: string
          updated_at?: string
          workload_hours?: number
        }
        Update: {
          allow_pdf_download?: boolean
          certificate_enabled?: boolean
          cover_url?: string | null
          created_at?: string
          delivery_url?: string | null
          description?: string
          duration_minutes?: number
          full_pdf_path?: string | null
          id?: string
          is_free?: boolean
          is_published?: boolean
          level?: string
          price?: number
          product_type?: string
          slug?: string
          sort_order?: number
          title?: string
          track_id?: string
          updated_at?: string
          workload_hours?: number
        }
        Relationships: [
          {
            foreignKeyName: "courses_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollments: {
        Row: {
          course_id: string
          created_at: string
          id: string
          last_accessed_at: string
          plan_at_enrollment: string
          started_at: string
          track_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          last_accessed_at?: string
          plan_at_enrollment?: string
          started_at?: string
          track_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          last_accessed_at?: string
          plan_at_enrollment?: string
          started_at?: string
          track_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      gateway_events: {
        Row: {
          event_id: string
          event_type: string | null
          id: string
          payment_id: string | null
          processed_at: string
          provider: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          event_type?: string | null
          id?: string
          payment_id?: string | null
          processed_at?: string
          provider: string
        }
        Update: {
          event_id?: string
          event_type?: string | null
          id?: string
          payment_id?: string | null
          processed_at?: string
          provider?: string
        }
        Relationships: []
      }
      module_progress: {
        Row: {
          completed: boolean
          completed_at: string | null
          course_id: string
          created_at: string
          id: string
          module_id: string
          progress_seconds: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string | null
          course_id: string
          created_at?: string
          id?: string
          module_id: string
          progress_seconds?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          course_id?: string
          created_at?: string
          id?: string
          module_id?: string
          progress_seconds?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "module_progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "module_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
        ]
      }
      modules: {
        Row: {
          complementary_content: string | null
          content_text: string | null
          content_type: string
          content_url: string | null
          course_id: string
          created_at: string
          description: string
          duration_minutes: number
          id: string
          intro_video_duration_seconds: number | null
          intro_video_path: string | null
          intro_video_poster_path: string | null
          is_published: boolean
          pdf_file_name: string | null
          pdf_file_size: number | null
          pdf_mime_type: string | null
          pdf_path: string | null
          pdf_total_pages: number | null
          pdf_uploaded_at: string | null
          slug: string
          sort_order: number
          title: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          complementary_content?: string | null
          content_text?: string | null
          content_type?: string
          content_url?: string | null
          course_id: string
          created_at?: string
          description?: string
          duration_minutes?: number
          id?: string
          intro_video_duration_seconds?: number | null
          intro_video_path?: string | null
          intro_video_poster_path?: string | null
          is_published?: boolean
          pdf_file_name?: string | null
          pdf_file_size?: number | null
          pdf_mime_type?: string | null
          pdf_path?: string | null
          pdf_total_pages?: number | null
          pdf_uploaded_at?: string | null
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          complementary_content?: string | null
          content_text?: string | null
          content_type?: string
          content_url?: string | null
          course_id?: string
          created_at?: string
          description?: string
          duration_minutes?: number
          id?: string
          intro_video_duration_seconds?: number | null
          intro_video_path?: string | null
          intro_video_poster_path?: string | null
          is_published?: boolean
          pdf_file_name?: string | null
          pdf_file_size?: number | null
          pdf_mime_type?: string | null
          pdf_path?: string | null
          pdf_total_pages?: number | null
          pdf_uploaded_at?: string | null
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          billing_type: string
          course_id: string | null
          created_at: string
          currency: string
          due_date: string | null
          id: string
          invoice_url: string | null
          paid_at: string | null
          pix_copy_paste: string | null
          pix_qr_code: string | null
          plan_id: string
          provider: string
          provider_payment_id: string
          raw_payload: NonNullable<Json>
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          billing_type?: string
          course_id?: string | null
          created_at?: string
          currency?: string
          due_date?: string | null
          id?: string
          invoice_url?: string | null
          paid_at?: string | null
          pix_copy_paste?: string | null
          pix_qr_code?: string | null
          plan_id: string
          provider?: string
          provider_payment_id: string
          raw_payload?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          billing_type?: string
          course_id?: string | null
          created_at?: string
          currency?: string
          due_date?: string | null
          id?: string
          invoice_url?: string | null
          paid_at?: string | null
          pix_copy_paste?: string | null
          pix_qr_code?: string | null
          plan_id?: string
          provider?: string
          provider_payment_id?: string
          raw_payload?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          created_at: string
          features: NonNullable<Json>
          id: string
          is_active: boolean
          name: string
          price: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          features?: NonNullable<Json>
          id: string
          is_active?: boolean
          name: string
          price?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          features?: NonNullable<Json>
          id?: string
          is_active?: boolean
          name?: string
          price?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          cpf_cnpj: string | null
          created_at: string
          full_name: string | null
          id: string
          last_login_at: string | null
          level: string
          linkedin_url: string | null
          plan: string
          status: string
          streak: number
          updated_at: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          last_login_at?: string | null
          level?: string
          linkedin_url?: string | null
          plan?: string
          status?: string
          streak?: number
          updated_at?: string
          xp?: number
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          last_login_at?: string | null
          level?: string
          linkedin_url?: string | null
          plan?: string
          status?: string
          streak?: number
          updated_at?: string
          xp?: number
        }
        Relationships: []
      }
      questions: {
        Row: {
          correct_answer: string
          course_id: string | null
          created_at: string
          difficulty: string
          explanation: string | null
          id: string
          last_used_at: string | null
          module_id: string
          options: NonNullable<Json>
          question: string
          sort_order: number
          source_type: string
          status: string
          times_used: number
          topic: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          correct_answer: string
          course_id?: string | null
          created_at?: string
          difficulty?: string
          explanation?: string | null
          id?: string
          last_used_at?: string | null
          module_id: string
          options?: NonNullable<Json>
          question: string
          sort_order?: number
          source_type?: string
          status?: string
          times_used?: number
          topic?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          correct_answer?: string
          course_id?: string | null
          created_at?: string
          difficulty?: string
          explanation?: string | null
          id?: string
          last_used_at?: string | null
          module_id?: string
          options?: NonNullable<Json>
          question?: string
          sort_order?: number
          source_type?: string
          status?: string
          times_used?: number
          topic?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          answers: NonNullable<Json>
          correct_count: number
          course_id: string | null
          created_at: string
          id: string
          module_id: string
          passed: boolean
          score: number
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          correct_count?: number
          course_id?: string | null
          created_at?: string
          id?: string
          module_id: string
          passed?: boolean
          score?: number
          total_questions?: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          correct_count?: number
          course_id?: string | null
          created_at?: string
          id?: string
          module_id?: string
          passed?: boolean
          score?: number
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_attempts_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          canceled_at: string | null
          created_at: string
          expires_at: string | null
          id: string
          plan_id: string
          provider: string | null
          provider_subscription_id: string | null
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canceled_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          plan_id: string
          provider?: string | null
          provider_subscription_id?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          canceled_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          plan_id?: string
          provider?: string | null
          provider_subscription_id?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      tracks: {
        Row: {
          created_at: string
          description: string
          hours: string
          icon: string
          id: string
          is_published: boolean
          level: string
          modules: number
          outcomes: string[]
          required_plan: string
          slug: string
          sort_order: number
          tag: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          hours: string
          icon?: string
          id?: string
          is_published?: boolean
          level: string
          modules?: number
          outcomes?: string[]
          required_plan?: string
          slug: string
          sort_order?: number
          tag: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          hours?: string
          icon?: string
          id?: string
          is_published?: boolean
          level?: string
          modules?: number
          outcomes?: string[]
          required_plan?: string
          slug?: string
          sort_order?: number
          tag?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_achievements: {
        Row: {
          achievement_id: string
          id: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          id?: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          achievement_id?: string
          id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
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
        ComputedFields: never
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
      xp_log: {
        Row: {
          amount: number
          created_at: string
          id: string
          reason: string
          reference_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          reason: string
          reference_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          reason?: string
          reference_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_list_payments: {
        Args: Record<PropertyKey, never>
        Returns: {
          amount: number
          billing_type: string
          course_id: string
          course_title: string
          created_at: string
          currency: string
          due_date: string
          email: string
          full_name: string
          id: string
          invoice_url: string
          paid_at: string
          plan_id: string
          provider: string
          provider_payment_id: string
          status: string
          user_id: string
        }[]
      }
      admin_list_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          certificates_count: number
          created_at: string
          email: string
          full_name: string
          id: string
          level: string
          plan: string
          role: string
          status: string
          streak: number
          xp: number
        }[]
      }
      admin_metrics: {
        Args: Record<PropertyKey, never>
        Returns: {
          active_courses: number
          approval_rate: number
          certificates_issued: number
          courses_completed: number
          total_students: number
        }[]
      }
      allocate_first_n_bonus: {
        Args: {
          _bonus_type: string
          _campaign_id: string
          _course_id: string
          _payment_id: string
          _user_id: string
        }
        Returns: Json
      }
      assemble_exam: {
        Args: { _course_id: string; _size?: number }
        Returns: {
          correct_answer: string
          course_id: string | null
          created_at: string
          difficulty: string
          explanation: string | null
          id: string
          last_used_at: string | null
          module_id: string
          options: NonNullable<Json>
          question: string
          sort_order: number
          source_type: string
          status: string
          times_used: number
          topic: string | null
          type: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "questions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      award_xp: {
        Args: { _amount: number; _reason: string; _ref: string; _user: string }
        Returns: undefined
      }
      can_access_track: {
        Args: { _track: string; _user: string }
        Returns: boolean
      }
      check_achievements: { Args: { _user: string }; Returns: undefined }
      compute_level: { Args: { _xp: number }; Returns: string }
      current_plan: { Args: { _user: string }; Returns: string }
      enroll_in_course: {
        Args: { _course_id: string }
        Returns: {
          course_id: string
          created_at: string
          id: string
          last_accessed_at: string
          plan_at_enrollment: string
          started_at: string
          track_id: string | null
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "enrollments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_bonus_download_path: { Args: { _bonus_id: string }; Returns: string }
      get_module_intro_video_path: {
        Args: { _module_id: string }
        Returns: {
          poster_path: string
          video_path: string
        }[]
      }
      get_module_pdf_path: { Args: { _module_id: string }; Returns: string }
      get_quiz_eligibility: {
        Args: { _course_id: string }
        Returns: {
          block_reason: string
          completed_required_modules: number
          completion_percent: number
          enrolled: boolean
          quiz_unlocked: boolean
          total_required_modules: number
        }[]
      }
      grant_paid_access: {
        Args: { _course_id?: string; _plan_id: string; _user_id: string }
        Returns: undefined
      }
      has_course_access: {
        Args: { _course: string; _user: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      mark_module_complete: {
        Args: { _module_id: string }
        Returns: {
          completed_modules: number
          completion_percent: number
          quiz_unlocked: boolean
          total_modules: number
        }[]
      }
      mark_questions_used: { Args: { _ids: string[] }; Returns: undefined }
      plan_rank: { Args: { _plan: string }; Returns: number }
      question_bank_coverage: {
        Args: Record<PropertyKey, never>
        Returns: {
          approved_count: number
          course_id: string
          course_title: string
          draft_count: number
          module_id: string
          module_title: string
        }[]
      }
      register_daily_login: {
        Args: Record<PropertyKey, never>
        Returns: {
          awarded: number
          new_streak: number
          new_xp: number
        }[]
      }
      validate_certificate: {
        Args: { _code: string }
        Returns: {
          completion_date: string
          course_slug: string
          course_title: string
          institution_name: string
          issued_at: string
          legal_footer: string
          status: string
          student_name: string
          track_title: string
          validation_code: string
          verification_url: string
          workload_hours: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "aluno"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "aluno"],
    },
  },
} as const
