const WP_API_URL = process.env.WP_API_URL || 'http://react-a-justicia.local/wp-json/wp/v2';

export interface WPPost {
  id: number;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  featured_media: number;
  slug: string;
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      media_details?: {
        sizes?: {
          full?: {
            source_url: string;
          };
          medium?: {
            source_url: string;
          };
        };
      };
    }>;
    author?: Array<{
      name: string;
    }>;
  };
  date: string;
  modified: string;
  yoast_head?: string;
  yoast_head_json?: {
    title?: string;
    description?: string;
  };
}

export interface WPPage extends WPPost {
  template?: string;
}

// Obtener todos los posts del blog
export async function getPosts(page = 1, perPage = 10): Promise<WPPost[]> {
  try {
    const response = await fetch(
      `${WP_API_URL}/posts?page=${page}&per_page=${perPage}&_embed`,
      {
        next: { revalidate: 3600 },
      }
    );
    if (!response.ok) throw new Error('Failed to fetch posts');
    return response.json();
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

// Obtener un post por slug
export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  try {
    const response = await fetch(
      `${WP_API_URL}/posts?slug=${slug}&_embed`,
      {
        next: { revalidate: 3600 },
      }
    );
    if (!response.ok) throw new Error('Failed to fetch post');
    const posts = await response.json();
    return posts[0] || null;
  } catch (error) {
    console.error('Error fetching post by slug:', error);
    return null;
  }
}

// Obtener últimos N posts
export async function getLatestPosts(limit = 3): Promise<WPPost[]> {
  try {
    const response = await fetch(
      `${WP_API_URL}/posts?per_page=${limit}&_embed&orderby=date&order=desc`,
      {
        next: { revalidate: 3600 },
      }
    );
    if (!response.ok) throw new Error('Failed to fetch latest posts');
    return response.json();
  } catch (error) {
    console.error('Error fetching latest posts:', error);
    return [];
  }
}

// Obtener página por slug
export async function getPageBySlug(slug: string): Promise<WPPage | null> {
  try {
    const response = await fetch(
      `${WP_API_URL}/pages?slug=${slug}&_embed`,
      {
        next: { revalidate: 3600 },
      }
    );
    if (!response.ok) throw new Error('Failed to fetch page');
    const pages = await response.json();
    return pages[0] || null;
  } catch (error) {
    console.error('Error fetching page by slug:', error);
    return null;
  }
}

// Obtener imagen destacada
export function getFeaturedImageUrl(post: WPPost): string {
  if (post._embedded?.['wp:featuredmedia']?.[0]) {
    return (
      post._embedded['wp:featuredmedia'][0].media_details?.sizes?.full?.source_url ||
      post._embedded['wp:featuredmedia'][0].media_details?.sizes?.medium?.source_url ||
      ''
    );
  }
  return '';
}

// Limpiar HTML renderizado
export function stripHtml(html: string): string {
  if (typeof window === 'undefined') {
    return html.replace(/<[^>]*>/g, '');
  }
  const tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

// Truncar texto
export function truncateText(text: string, maxLength: number = 150): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}
