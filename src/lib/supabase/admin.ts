import { createClient } from "@supabase/supabase-js";
import { tryCreateClient } from "@/src/lib/supabase/server";

export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
<<<<<<< Updated upstream
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) {
    throw new Error("Service role is not configured on the server.");
  }
  if (key.startsWith("eyJ") === false && key.length < 20) {
    throw new Error("Service role is not configured on the server.");
  }

  return createClient(url, key, {
=======
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceRoleKey) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
>>>>>>> Stashed changes
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

<<<<<<< Updated upstream
export function hasServiceRole() {
  return Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());
=======
export async function getAdminClient() {
  const adminClient = createAdminClient();
  if (adminClient) {
    return adminClient;
  }
  const client = await tryCreateClient();
  if (!client) {
    throw new Error("Supabase environment variables are missing.");
  }
  return client;
>>>>>>> Stashed changes
}
