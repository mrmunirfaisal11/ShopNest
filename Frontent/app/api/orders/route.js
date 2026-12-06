import { apiError, cleanString } from "@/lib/api-utils";
import { getAuthContext } from "@/lib/auth";
import { getDataProviderName } from "@/lib/data/provider";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function parseItems(body) {
  const rawItems = body?.items;
  if (!Array.isArray(rawItems) || rawItems.length === 0) return null;
  if (rawItems.length > 50) return null;

  const items = [];
  for (const raw of rawItems) {
    const productId = cleanString(
      raw?.productId ?? raw?.product_id ?? raw?.id,
      80,
    );
    const quantity = Number(raw?.quantity);
    if (!productId || !UUID_PATTERN.test(productId)) return null;
    if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 99) {
      return null;
    }
    items.push({ productId, quantity });
  }
  return items;
}

function parseShippingAddress(body) {
  const raw = body?.shippingAddress ?? body?.shipping_address;
  if (!raw || typeof raw !== "object") return null;

  const address = {
    full_name: cleanString(raw.full_name ?? raw.fullName, 120),
    phone: cleanString(raw.phone, 30),
    address: cleanString(raw.address ?? raw.address_line, 300),
    city: cleanString(raw.city, 80),
    postal_code: cleanString(raw.postal_code ?? raw.postalCode, 20),
    notes: cleanString(raw.notes, 500),
  };

  if (!address.full_name || !address.phone || !address.address || !address.city) {
    return null;
  }
  return address;
}

export async function GET() {
  const context = await getAuthContext();
  if (context.error) return apiError(context.error, context.status);

  const { data, error } = await context.supabase
    .from("orders")
    .select("*, order_items(*)")
    .order("created_at", { ascending: false });

  if (error) {
    return apiError("Could not load your orders.", 500);
  }

  return Response.json({ orders: data || [] });
}

export async function POST(request) {
  const context = await getAuthContext();
  if (context.error) return apiError(context.error, context.status);

  const provider = getDataProviderName();
  if (provider !== "supabase" || !isSupabaseConfigured()) {
    return apiError(
      "Checkout is only available with the Supabase catalogue. Set DATA_PROVIDER=supabase, configure Supabase, and seed products before placing an order.",
      409,
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return apiError("Invalid JSON request body.", 400);
  }

  const items = parseItems(body);
  if (!items) {
    return apiError("Order items are invalid. Each item needs a product id and a positive quantity.", 400);
  }

  const shippingAddress = parseShippingAddress(body);
  if (!shippingAddress) {
    return apiError("A complete shipping address is required.", 400);
  }

  const { data, error } = await context.supabase.rpc("create_order", {
    p_items: items,
    p_shipping_address: shippingAddress,
  });

  if (error) {
    const safeMessage = String(error.message || "");
    const isValidationError = /required|invalid|not found|inactive|insufficient|quantity|stock/i.test(
      safeMessage,
    );
    if (!isValidationError) {
      console.error("create_order failed:", safeMessage);
    }
    return apiError(
      isValidationError ? safeMessage : "Could not create the order. Please try again.",
      isValidationError ? 400 : 500,
    );
  }

  const order = Array.isArray(data) ? data[0] : data;
  return Response.json({ order }, { status: 201 });
}
