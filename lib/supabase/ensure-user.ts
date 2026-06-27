import { createClient } from "./client";

export async function ensureSupabaseUser() {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return user;
  }

  const { data, error } = await supabase.auth.signInAnonymously();

  if (error) {
    throw error;
  }

  if (!data.user) {
    throw new Error("Anonymous sign-in did not return a user.");
  }

  return data.user;
}
