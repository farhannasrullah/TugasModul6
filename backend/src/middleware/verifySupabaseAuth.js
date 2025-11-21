// backend/src/middleware/verifySupabaseAuth.js
import { supabase } from "../config/supabaseClient.js";

/**
 * Middleware untuk memverifikasi access token Supabase.
 * Mengharapkan header: Authorization: Bearer <access_token>
 */
export default async function verifySupabaseAuth(req, res, next) {
  try {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ message: "No token provided" });
    const parts = auth.split(" ");
    if (parts.length !== 2) return res.status(401).json({ message: "Invalid auth header" });
    const token = parts[1];

    // Supabase server-side: gunakan getUser(token)
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    // set user pada req untuk controller
    req.user = data.user;
    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    return res.status(401).json({ message: "Auth verification failed" });
  }
}
