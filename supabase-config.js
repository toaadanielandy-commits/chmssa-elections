
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://uxwlucxkqckdulhpkutq.supabase.com';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_NrlQoEY0zR_gsYbOWuOH7w_jmoWjVBa';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
