export interface Review {
  id: string;
  author: string;
  quote: string;
  rating?: number;
  sourceUrl?: string;
}

/**
 * Keep empty until genuine customer reviews from Google are provided by the owner.
 * Never add fabricated reviews or ratings.
 */
export const REVIEWS: Review[] = [];
