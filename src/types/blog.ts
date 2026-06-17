/* -------------------------------------------------------------------------- */
/*  Shared API + domain types (mirrors the NestJS backend)                    */
/* -------------------------------------------------------------------------- */

export type PostStatus = "DRAFT" | "SCHEDULED" | "PUBLISHED" | "ARCHIVED";
export type CommentStatus =
  | "PENDING"
  | "APPROVED"
  | "PUBLISHED"
  | "HIDDEN"
  | "DELETED";
export type UserRoleName = "STUDENT" | "ADMIN" | "SUPER_ADMIN";

/** Standard envelope returned by the backend response interceptor. */
export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export interface Paginated<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface Role {
  id: string;
  name: UserRoleName;
  description?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string | null;
  country?: string | null;
  isActive: boolean | number;
  roleId?: string;
  role?: Role;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  seo_meta_title?: string | null;
  seo_meta_description?: string | null;
  is_enabled: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  created_at?: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  featured_image_url?: string | null;
  author_id: number;
  author?: User;
  read_time_minutes?: number;
  status: PostStatus;
  scheduled_at?: string | null;
  published_at?: string | null;
  seo_meta_title?: string | null;
  seo_meta_description?: string | null;
  views_count: number;
  likes_count: number;
  comments_count: number;
  is_featured: boolean;
  categories?: Category[];
  tags?: Tag[];
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  post_id?: string;
  parent_id: string | null;
  content: string;
  status: CommentStatus;
  likes_count: number;
  dislikes_count: number;
  user?: User;
  author?: User;
  replies?: Comment[];
  created_at: string;
  updated_at: string;
}

export interface AuthResult {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface PostQuery {
  status?: PostStatus;
  author_id?: number;
  category_slug?: string;
  tag_slug?: string;
  search?: string;
  page?: number;
  limit?: number;
  sort?: "latest" | "popular" | "oldest";
}
