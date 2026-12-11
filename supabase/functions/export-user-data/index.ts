// Edge Function TEMPORÁRIA de exportação de dados históricos para migração.
// Protegida pelo header `x-export-secret`, que precisa bater com a variável
// de ambiente EXPORT_SECRET. Usa a service role internamente (bypassa RLS).
// APAGUE este arquivo assim que terminar a migração.
//
// Download (troque SEU_SEGREDO e SEU-REF pelos valores reais):
//   curl -H "x-export-secret: SEU_SEGREDO" \
//     "https://SEU-REF.supabase.co/functions/v1/export-user-data" -o export.json

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const PAGE_SIZE = 1000;
const SIGNED_URL_SECONDS = 3600;

const PUBLIC_TABLES = [
  "profiles",
  "user_roles",
  "enrollments",
  "subscriptions",
  "payments",
  "module_progress",
  "quiz_attempts",
  "certificates",
  "xp_log",
  "user_achievements",
  "bonus_downloads",
  "bonus_allocations",
  "gateway_events",
] as const;

const PRIVATE_BUCKETS = ["avatars", "certificates"] as const;

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "x-export-secret, content-type, authorization",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" },
  });
}

// Comparação em tempo constante para não vazar o segredo por timing.
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

// Lê a tabela inteira paginando por `id` (todas as tabelas da lista têm `id`).
async function fetchAllRows(
  // deno-lint-ignore no-explicit-any
  supabase: any,
  table: string,
): Promise<unknown[]> {
  const rows: unknown[] = [];
  let from = 0;
  for (;;) {
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .order("id", { ascending: true })
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw new Error(`${error.message}${error.code ? ` (${error.code})` : ""}`);
    const batch = data ?? [];
    rows.push(...batch);
    if (batch.length < PAGE_SIZE) break;
    from += PAGE_SIZE;
  }
  return rows;
}

async function fetchAllAuthUsers(
  // deno-lint-ignore no-explicit-any
  supabase: any,
): Promise<unknown[]> {
  const users: unknown[] = [];
  let page = 1;
  for (;;) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage: PAGE_SIZE,
    });
    if (error) throw new Error(error.message);
    const batch = data?.users ?? [];
    for (const u of batch) {
      users.push({
        id: u.id,
        email: u.email ?? null,
        phone: u.phone ?? null,
        email_confirmed_at: u.email_confirmed_at ?? null,
        phone_confirmed_at: u.phone_confirmed_at ?? null,
        raw_user_meta_data: u.raw_user_meta_data ?? null,
        app_metadata: u.app_metadata ?? null,
        created_at: u.created_at ?? null,
      });
    }
    if (batch.length < PAGE_SIZE) break;
    page += 1;
  }
  return users;
}

// Lista recursivamente todos os objetos de um bucket (inclui subpastas).
async function listBucketFiles(
  // deno-lint-ignore no-explicit-any
  supabase: any,
  bucket: string,
  prefix = "",
): Promise<string[]> {
  const paths: string[] = [];
  let offset = 0;
  for (;;) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(prefix, { limit: PAGE_SIZE, offset });
    if (error) throw new Error(error.message);
    const batch = data ?? [];
    if (batch.length === 0) break;
    for (const item of batch) {
      const fullPath = prefix ? `${prefix}/${item.name}` : item.name;
      // Pastas não têm `id`; objetos têm.
      if (item.id === null || item.id === undefined) {
        const nested = await listBucketFiles(supabase, bucket, fullPath);
        paths.push(...nested);
      } else {
        paths.push(fullPath);
      }
    }
    if (batch.length < PAGE_SIZE) break;
    offset += PAGE_SIZE;
  }
  return paths;
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (req.method !== "GET") {
    return jsonResponse({ error: "Use GET." }, 405);
  }

  const expectedSecret = Deno.env.get("EXPORT_SECRET");
  if (!expectedSecret) {
    return jsonResponse(
      {
        error:
          "EXPORT_SECRET não está configurada nesta função. Defina a variável de ambiente EXPORT_SECRET e chame de novo com o header x-export-secret.",
      },
      500,
    );
  }

  const providedSecret = req.headers.get("x-export-secret") ?? "";
  if (!safeEqual(providedSecret, expectedSecret)) {
    return jsonResponse({ error: "x-export-secret inválido ou ausente." }, 401);
  }

  const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
  const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    return jsonResponse(
      { error: "SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY ausentes no ambiente." },
      500,
    );
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // deno-lint-ignore no-explicit-any
  const data: Record<string, any> = {};
  const counts: Record<string, number> = {};
  const errors: Record<string, string> = {};

  // 1. auth.users
  try {
    const authUsers = await fetchAllAuthUsers(supabase);
    data.auth_users = authUsers;
    counts.auth_users = authUsers.length;
  } catch (e) {
    errors.auth_users = e instanceof Error ? e.message : String(e);
  }

  // 2..14. tabelas públicas
  for (const table of PUBLIC_TABLES) {
    try {
      const rows = await fetchAllRows(supabase, table);
      data[table] = rows;
      counts[table] = rows.length;
    } catch (e) {
      errors[table] = e instanceof Error ? e.message : String(e);
    }
  }

  // Buckets privados: caminho completo + URL assinada de 1 hora.
  const storage: Record<string, unknown[]> = {};
  for (const bucket of PRIVATE_BUCKETS) {
    try {
      const paths = await listBucketFiles(supabase, bucket);
      const files: unknown[] = [];
      for (const path of paths) {
        const { data: signed, error: signError } = await supabase.storage
          .from(bucket)
          .createSignedUrl(path, SIGNED_URL_SECONDS);
        if (signError) {
          files.push({ path, signed_url: null, error: signError.message });
          continue;
        }
        files.push({ path, signed_url: signed?.signedUrl ?? null });
      }
      storage[bucket] = files;
      counts[`storage:${bucket}`] = files.length;
    } catch (e) {
      errors[`storage:${bucket}`] = e instanceof Error ? e.message : String(e);
      storage[bucket] = [];
    }
  }

  return jsonResponse({
    generated_at: new Date().toISOString(),
    signed_url_expires_in_seconds: SIGNED_URL_SECONDS,
    note:
      "auth.users exportado sem encrypted_password (apenas as colunas solicitadas).",
    counts,
    errors,
    auth_users: data.auth_users ?? [],
    tables: Object.fromEntries(
      PUBLIC_TABLES.map((t) => [t, data[t] ?? []]),
    ),
    storage,
  });
});
