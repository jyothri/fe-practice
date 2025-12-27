import { isValidImageUrl } from './imageValidator';
import type { RedditPost, CarouselImage } from '../types';

export function filterValidImages(posts: RedditPost[]): CarouselImage[] {
  return posts
    .filter((post) => {
      const data = post.data;

      // Skip videos
      if (data.is_video) return false;

      // Skip if post_hint is not 'image'
      if (data.post_hint && data.post_hint !== 'image') return false;

      // Check if url_overridden_by_dest exists and is valid image
      const url = data.url_overridden_by_dest || data.url;
      return url && isValidImageUrl(url);
    })
    .map((post) => ({
      id: post.data.id,
      url: post.data.url_overridden_by_dest || post.data.url || '',
      title: post.data.title,
    }));
}
