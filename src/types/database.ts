export type SiteSettingsRow = {
  singleton_key: boolean;
  partner_name: string;
  sender_name: string;
  anniversary_date: string;
  timezone: string;
  hero_heading: string;
  hero_message: string;
  header_subtitle: string;
  footer_message: string;
  updated_at: string;
};

export type MusicSettingsRow = {
  singleton_key: boolean;
  enabled: boolean;
  music_mode: 'ambient' | 'uploaded';
  audio_path: string | null;
  updated_at: string;
};

export type MemoryRow = {
  id: string;
  title: string;
  caption: string;
  description: string;
  image_path: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type TimelineEventRow = {
  id: string;
  title: string;
  description: string;
  event_date: string;
  image_path: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type LetterRow = {
  id: string;
  envelope_label: string;
  envelope_title: string;
  letter_title: string;
  letter_body: string;
  envelope_icon: string;
  is_special: boolean;
  audio_path: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type SurpriseSettingsRow = {
  singleton_key: boolean;
  voucher_title: string;
  voucher_message: string;
  validity_text: string;
  redemption_message: string;
  passphrase_hash: string;
  preview_enabled: boolean;
  is_active: boolean;
  updated_at: string;
};

type Table<Row, Insert, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

type ContentTable<Row extends { id: string; created_at: string; updated_at: string }> = Table<
  Row,
  Omit<Row, 'id' | 'created_at' | 'updated_at'> &
    Partial<Pick<Row, 'id' | 'created_at' | 'updated_at'>>,
  Partial<Omit<Row, 'id' | 'created_at'>>
>;

type AdminUserRow = { id: string; role: 'admin'; created_at: string };

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '12';
  };
  public: {
    Tables: {
      admin_users: Table<AdminUserRow, { id: string; role?: 'admin'; created_at?: string }>;
      site_settings: Table<SiteSettingsRow, Partial<SiteSettingsRow>>;
      music_settings: Table<MusicSettingsRow, Partial<MusicSettingsRow>>;
      surprise_settings: Table<
        SurpriseSettingsRow,
        Partial<SurpriseSettingsRow> & { passphrase_hash: string }
      >;
      memories: ContentTable<MemoryRow>;
      timeline_events: ContentTable<TimelineEventRow>;
      letters: ContentTable<LetterRow>;
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};