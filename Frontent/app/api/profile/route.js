import { apiError, cleanString } from "@/lib/api-utils";
import { getAuthContext } from "@/lib/auth";

export async function GET() {
  const context = await getAuthContext();
  if (context.error) return apiError(context.error, context.status);

  const { data, error } = await context.supabase
    .from("profiles")
    .select("*")
    .eq("id", context.user.id)
    .maybeSingle();

  if (error) return apiError("Could not load your profile.", 500);
  return Response.json({ profile: data ?? null });
}

export async function PATCH(request) {
  const context = await getAuthContext();
  if (context.error) return apiError(context.error, context.status);

  let body;
  try {
    body = await request.json();
  } catch {
    return apiError("Invalid JSON request body.", 400);
  }

  const updates = {};
  if (body?.full_name !== undefined) {
    updates.full_name = cleanString(body.full_name, 120);
  }
  if (body?.phone !== undefined) {
    updates.phone = cleanString(body.phone, 30);
  }
  if (body?.address !== undefined) {
    updates.address = cleanString(body.address, 500);
  }

  if (!Object.keys(updates).length) {
    return apiError("No editable profile fields were provided.", 400);
  }

  const { data, error } = await context.supabase
    .from("profiles")
    .update(updates)
    .eq("id", context.user.id)
    .select("*")
    .single();

  if (error) return apiError("Could not update your profile.", 500);
  return Response.json({ profile: data });
}
