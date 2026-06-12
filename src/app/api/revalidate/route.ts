import { revalidatePath } from "next/cache";
import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

/**
 * Webhook de revalidación ISR para WordPress.
 *
 * WP llama a este endpoint en cada `save_post` (ver snippet en
 * LANZAMIENTO.md §A.5) para forzar que Next.js regenere la página afectada
 * sin esperar los 3600s del `next: { revalidate }` de wp.ts.
 *
 * Uso esperado desde WP:
 *   POST https://defensayjusticia.cl/api/revalidate?secret=XXX&path=/blog/mi-post
 *
 * Acepta GET también, para verificación manual desde el navegador/curl.
 * El secreto se valida contra REVALIDATION_SECRET (env var, nunca en el repo).
 */

function secretMatches(provided: string | null): boolean {
  const expected = process.env.REVALIDATION_SECRET;
  if (!expected || !provided) return false;

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  // timingSafeEqual exige buffers de igual longitud.
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function handle(request: NextRequest) {
  if (!process.env.REVALIDATION_SECRET) {
    return Response.json(
      { revalidated: false, message: "REVALIDATION_SECRET no configurado en el servidor" },
      { status: 500 }
    );
  }

  const { searchParams } = request.nextUrl;

  if (!secretMatches(searchParams.get("secret"))) {
    return Response.json(
      { revalidated: false, message: "Secreto inválido" },
      { status: 401 }
    );
  }

  const path = searchParams.get("path");
  if (!path) {
    return Response.json(
      { revalidated: false, message: "Falta el parámetro 'path' a revalidar" },
      { status: 400 }
    );
  }

  // Path literal (ej. /blog/mi-post): no requiere el parámetro 'type'.
  revalidatePath(path);

  // Si se revalida un post individual, refrescar también el índice del blog
  // para que la lista muestre el cambio (nuevo post, título editado, etc.).
  if (path.startsWith("/blog/") && path !== "/blog") {
    revalidatePath("/blog");
  }

  return Response.json({ revalidated: true, path, now: Date.now() });
}

export async function POST(request: NextRequest) {
  return handle(request);
}

export async function GET(request: NextRequest) {
  return handle(request);
}
