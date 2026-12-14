const SUPABASE_URL = "https://qmeflbzwfyuqbpspiptu.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_HH5kscsPmXncrtmPmAK4pw_BQNBwHrq";

window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
