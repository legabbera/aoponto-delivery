import { createClient } from '@supabase/supabase-js';

// Mesmo banco oficial do Ao Ponto Lojas para sincronizar lojas, produtos e pedidos em tempo real
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://rmutpgnnsujasfgdrbnz.supabase.co';
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJtdXRwZ25uc3VqYXNmZ2RyYm56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMyODg1NjEsImV4cCI6MjEwODg2NDU2MX0.iONBsrp0g3lW8XUbmBblRd1Qsfufq5uj2SnWrigQMOg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
