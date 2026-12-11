import { timingSafeEqual } from "crypto";
import { createFileRoute } from "@tanstack/react-router";

/**
 * TEMPORÁRIO — exportação completa de dados para migração.
 * Protegido pelo header `x-export-secret` (comparado com EXPORT_SECRET).
 * Remover após concluir a migração.
 */
const TABLES = [
  "profiles", "user_roles", "enrollments", "subscriptions", "payments",
  "module_progress", "quiz_attempts", "certificates", "xp_log",
  "user_achievements", "bonus_downloads", "bonus_allocations", "gateway_events",
] as const;
const BUCKETS = ["avatars", "certificates"] as const;
const PAGE = 1000;

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export const Route = createFileRoute("/api/public/export-data")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const expected = process.env.EXPORT_SECRET;
        const provided = request.headers.get("x-export-secret") ?? "";
        if (!expected || expected.length < 16 || !safeEqual(provided, expected)) {
          return new Response(JSON.stringify({ error: "unauthorized" }), {
            status: 401, headers: { "content-type": "application/json" },
          });
        }
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        // Tipagem dinâmica: tabelas iteradas por nome.
        const db = supabaseAdmin as unknown as {
          from: (t: string) => { select: (c: string) => { range: (a: number, b: number) => Promise<{ data: unknown[] | null; error: { message: string } | null }> } };
        };

        try {
          // 1. auth.users (paginado)
          const users: Record<string, unknown>[] = [];
          for (let page = 1; ; page++) {
            const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: PAGE });
            if (error) throw new Error(`auth.users: ${error.message}`);
            for (const u of data.users) {
              users.push({
                id: u.id, email: u.email ?? null, phone: u.phone ?? null,
                email_confirmed_at: u.email_confirmed_at ?? null,
                phone_confirmed_at: u.phone_confirmed_at ?? null,
                raw_user_meta_data: u.user_metadata ?? {},
                app_metadata: u.app_metadata ?? {},
                created_at: u.created_at,
              });
            }
            if (data.users.length < PAGE) break;
          }

          // 2. Tabelas públicas (paginadas)
          const tables: Record<string, unknown[]> = {};
          for (const t of TABLES) {
            const rows: unknown[] = [];
            for (let from = 0; ; from += PAGE) {
              const { data, error } = await db.from(t).select("*").range(from, from + PAGE - 1);
              if (error) throw new Error(`${t}: ${error.message}`);
              rows.push(...(data ?? []));
              if (!data || data.length < PAGE) break;
            }
            tables[t] = rows;
          }

          // 3. Arquivos dos buckets (recursivo) + URL assinada de 1h
          const storage: Record<string, { path: string; size: number | null; signed_url: string | null }[]> = {};
          for (const bucket of BUCKETS) {
            const files: { path: string; size: number | null; signed_url: string | null }[] = [];
            const walk = async (prefix: string): Promise<void> => {
              for (let offset = 0; ; offset += PAGE) {
                const { data, error } = await supabaseAdmin.storage.from(bucket).list(prefix, { limit: PAGE, offset });
                if (error) throw new Error(`${bucket}/${prefix}: ${error.message}`);
                for (const item of data ?? []) {
                  const full = prefix ? `${prefix}/${item.name}` : item.name;
                  if (item.id === null) await walk(full); // pasta
                  else files.push({ path: full, size: (item.metadata?.size as number | undefined) ?? null, signed_url: null });
                }
                if (!data || data.length < PAGE) break;
              }
            };
            await walk("");
            for (let i = 0; i < files.length; i += 100) {
              const chunk = files.slice(i, i + 100);
              const { data } = await supabaseAdmin.storage.from(bucket).createSignedUrls(chunk.map((f) => f.path), 3600);
              data?.forEach((d, j) => { const f = chunk[j]; if (f) f.signed_url = d.signedUrl ?? null; });
            }
            storage[bucket] = files;
          }

          const body = {
            exported_at: new Date().toISOString(),
            counts: { auth_users: users.length, ...Object.fromEntries(Object.entries(tables).map(([k, v]) => [k, v.length])), ...Object.fromEntries(Object.entries(storage).map(([k, v]) => [`storage_${k}`, v.length])) },
            auth_users: users, tables, storage,
          };
          return new Response(JSON.stringify(body), {
            status: 200,
            headers: {
              "content-type": "application/json",
              "content-disposition": `attachment; filename="fcia-export-${Date.now()}.json"`,
              "cache-control": "no-store",
            },
          });
        } catch (e) {
          return new Response(JSON.stringify({ error: (e as Error).message }), {
            status: 500, headers: { "content-type": "application/json" },
          });
        }
      },
    },
  },
});
