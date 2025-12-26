import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xfoeavctbgrgjpoxieit.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhmb2VhdmN0YmdyZ2pwb3hpZWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU0NTk5NzgsImV4cCI6MjA4MTAzNTk3OH0.NhrOGKd-89DpoNO4sKJYCGUGo4ZiFMKpP8C8VlbTZwk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);