import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});
export type LoginValues = z.infer<typeof loginSchema>;

export const postSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(200),
  slug: z
    .string()
    .max(220)
    .optional()
    .or(z.literal("")),
  content: z.string().min(10, "Content is too short"),
  featured_image_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"]),
  scheduled_at: z.string().optional().or(z.literal("")),
  is_featured: z.boolean().optional(),
  seo_meta_title: z.string().max(255).optional().or(z.literal("")),
  seo_meta_description: z.string().max(500).optional().or(z.literal("")),
  category_ids: z.array(z.string()).optional(),
  tag_ids: z.array(z.string()).optional(),
});
export type PostValues = z.infer<typeof postSchema>;

export const categorySchema = z.object({
  name: z.string().min(2, "Name is required").max(120),
  description: z.string().max(500).optional().or(z.literal("")),
  seo_meta_title: z.string().max(255).optional().or(z.literal("")),
  seo_meta_description: z.string().max(500).optional().or(z.literal("")),
  is_enabled: z.boolean().optional(),
});
export type CategoryValues = z.infer<typeof categorySchema>;

export const tagSchema = z.object({
  name: z.string().min(2, "Tag name is required").max(60),
});
export type TagValues = z.infer<typeof tagSchema>;

export const userSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  email: z.string().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Must include uppercase, lowercase and a number",
    ),
  roleId: z.number().int().min(1).max(3),
  phoneNumber: z.string().max(20).optional().or(z.literal("")),
  country: z.string().max(100).optional().or(z.literal("")),
});
export type UserValues = z.infer<typeof userSchema>;
