import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/wp";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Articulo no encontrado | Defensa y Justicia",
    };
  }

  return {
    title: `${post.title.rendered} | Defensa y Justicia`,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 py-16">
      <Link href="/blog" className="mb-10 text-sm font-semibold text-[#2c669c]">
        Volver al blog
      </Link>

      <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#12253c]/10 md:p-10">
        <time className="text-sm font-medium text-[#666670]">
          {new Intl.DateTimeFormat("es-CL", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          }).format(new Date(post.date))}
        </time>

        <h1
          className="mt-4 text-4xl font-bold tracking-tight text-[#12253c] md:text-5xl"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />

        <div
          className="wp-content mt-10 max-w-none text-[#333330]"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
      </article>
    </main>
  );
}
