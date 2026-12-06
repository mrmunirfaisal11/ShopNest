import { apiError } from "@/lib/api-utils";
import { getAuthContext } from "@/lib/auth";

export async function GET() {
  const context = await getAuthContext();
  if (context.error) return apiError(context.error, context.status);

  const { data: profile } = await context.supabase
    .from("profiles")
    .select("*")
    .eq("id", context.user.id)
    .maybeSingle();

  return Response.json({
    user: {
      id: context.user.id,
      email: context.user.email,
      created_at: context.user.created_at,
    },
    profile: profile ?? null,
  });
}
