import Link from "next/link";
import { getLatestPosts } from "@/lib/wp";

export const metadata = {
  title: "Blog | Defensa y Justicia",
  description: "Ultimas publicaciones juridicas de Defensa y Justicia.",
};

export default async function BlogPage() {
  const posts = await getLatestPosts(10);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-16">
      <Link href="/" className="mb-10 text-sm font-semibold text-[#2c669c]">
        Volver al inicio
      </Link>

      <section className="mb-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#f3af3d]">
          Blog
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-[#12253c] md:text-5xl">
          Publicaciones desde WordPress
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[#666670]">
          Primer listado headless: estos posts vienen directamente desde la
          REST API de WordPress.
        </p>
      </section>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#666670]/30 bg-white p-8 text-[#666670]">
          No se pudieron cargar publicaciones. Revisa que WordPress este
          encendido y que `WP_API_URL` apunte al endpoint correcto.
        </div>
      ) : (
        <div className="grid gap-5">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl border border-[#12253c]/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <time className="text-sm font-medium text-[#666670]">
                {new Intl.DateTimeFormat("es-CL", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                }).format(new Date(post.date))}
              </time>
              <h2
                className="mt-3 text-2xl font-semibold text-[#12253c]"
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
              />
              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex rounded-full bg-[#12253c] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2c669c]"
              >
                Leer articulo
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
