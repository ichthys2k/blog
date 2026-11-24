import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'src/content/blog');

export interface PostMetadata {
  title: string;
  date: string;
  excerpt: string;
  slug: string;
  image?: string;
}

export function getSortedPostsData(): PostMetadata[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  
  const fileNames = fs.readdirSync(postsDirectory).filter(fileName => fileName.endsWith('.md'));
  const allPostsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    // Extract first markdown image URL if present
    let image = '';
    const imageMatch = matterResult.content.match(/!\[.*?\]\((.*?)\)/);
    if (imageMatch && imageMatch[1]) {
      image = imageMatch[1];
    }

    return {
      slug,
      image,
      ...(matterResult.data as Omit<PostMetadata, 'slug' | 'image'>),
    };
  });

  // Artikel mit einem Datum in der Zukunft erst ab diesem Tag veröffentlichen.
  // Mit SHOW_FUTURE_POSTS=1 (z. B. für die lokale Vorschau) werden alle angezeigt.
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });
  const visiblePosts = process.env.SHOW_FUTURE_POSTS === '1'
    ? allPostsData
    : allPostsData.filter((post) => String(post.date) <= today);

  return visiblePosts.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}


export function getPostData(slug: string) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents);

  return {
    slug,
    content: matterResult.content,
    ...(matterResult.data as Omit<PostMetadata, 'slug'>),
  };
}
