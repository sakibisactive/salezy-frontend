import { siteConfig } from "@/config/site";

// Re-exported from the shared bridge so there is one base-URL rule in the app.
export { API_BASE_URL } from "@/lib/api/http";

export const SITE_NAME = siteConfig.name;
export const SITE_DESCRIPTION = siteConfig.description;

export const SEARCH_PLACEHOLDER = "Search";

export const CATEGORIES_HEADING = "Browse By Category";

export const BEST_SELLING_HEADING = "Best Selling Products";

export const PRODUCTS_PER_PAGE = 8;

export const MOCK_LATENCY_MS = 200;

export const BRAND_PARTNERS_HEADING = "Our Brand Partners";

export const VIEW_ALL_PARTNERS_LABEL = "View All Partners";

export const LATEST_BLOGS_HEADING = "Latest Blogs";

export const READ_MORE_LABEL = "Read More";

export const TESTIMONIALS_HEADING = "Testimonials";

export const BUY_LABEL = "Buy";

export const MAX_RATING = 5;

export const SOCIAL_LINKS_LABEL = "Follow us";

export const NEWSLETTER_SUCCESS = "Thanks — you're subscribed.";

export const NEWSLETTER_ERROR = "Something went wrong. Please try again.";
