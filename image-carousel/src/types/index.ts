export interface RedditPost {
  kind: string;
  data: {
    id: string;
    title: string;
    url_overridden_by_dest?: string;
    url?: string;
    is_video?: boolean;
    post_hint?: string;
  };
}

export interface RedditResponse {
  kind: string;
  data: {
    children: RedditPost[];
  };
}

export interface CarouselImage {
  id: string;
  url: string;
  title: string;
}
