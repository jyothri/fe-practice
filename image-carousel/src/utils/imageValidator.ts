const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp'];
const IMAGE_DOMAINS = ['i.redd.it', 'i.imgur.com', 'preview.redd.it'];

export function isValidImageUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);

    // Check if domain is known image host
    const isImageDomain = IMAGE_DOMAINS.some((domain) =>
      urlObj.hostname.includes(domain)
    );

    // Check if URL ends with image extension
    const hasImageExtension = IMAGE_EXTENSIONS.some((ext) =>
      urlObj.pathname.toLowerCase().endsWith(ext)
    );

    return isImageDomain || hasImageExtension;
  } catch {
    return false;
  }
}
