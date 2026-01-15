export interface Post {
  id?: number;
  title: string;
  description: string;
  creatorEmail: string;
  creatorUsername: string;
  createdAt: string;
  likeCount?: number;        // Add this
  dislikeCount?: number;     // Add this
  userReaction?: string | null; // Add this: "like", "dislike", or null
}

