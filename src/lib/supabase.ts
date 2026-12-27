import { createBrowserClient } from "@supabase/ssr";

import { supabaseKey, supabaseUrl } from "./supabase-env";

// Client dùng trong trình duyệt, phiên đăng nhập lưu trong cookie.
export const supabase = createBrowserClient(supabaseUrl, supabaseKey);
