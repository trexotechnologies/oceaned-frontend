import { baseApi } from "./baseApi";
import type { ApiEnvelope, Post } from "@/types/blog";

export const engagementApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLikeCount: builder.query<number, string>({
      query: (postId) => `/posts/${postId}/like/count`,
      transformResponse: (r: ApiEnvelope<{ count?: number } | number>) => {
        const d = r.data as { count?: number } | number;
        return typeof d === "number" ? d : (d?.count ?? 0);
      },
      providesTags: (_r, _e, postId) => [{ type: "Like", id: postId }],
    }),
    hasLiked: builder.query<boolean, string>({
      query: (postId) => `/posts/${postId}/like`,
      transformResponse: (r: ApiEnvelope<{ liked?: boolean } | boolean>) => {
        const d = r.data as { liked?: boolean } | boolean;
        return typeof d === "boolean" ? d : Boolean(d?.liked);
      },
      providesTags: (_r, _e, postId) => [{ type: "Like", id: `${postId}-me` }],
    }),
    likePost: builder.mutation<unknown, string>({
      query: (postId) => ({ url: `/posts/${postId}/like`, method: "POST" }),
      invalidatesTags: (_r, _e, postId) => [
        { type: "Like", id: postId },
        { type: "Like", id: `${postId}-me` },
      ],
    }),
    unlikePost: builder.mutation<unknown, string>({
      query: (postId) => ({ url: `/posts/${postId}/like`, method: "DELETE" }),
      invalidatesTags: (_r, _e, postId) => [
        { type: "Like", id: postId },
        { type: "Like", id: `${postId}-me` },
      ],
    }),
    savePost: builder.mutation<unknown, string>({
      query: (postId) => ({ url: `/posts/${postId}/save`, method: "POST" }),
    }),
    unsavePost: builder.mutation<unknown, string>({
      query: (postId) => ({ url: `/posts/${postId}/save`, method: "DELETE" }),
    }),
    getSavedPosts: builder.query<Post[], void>({
      query: () => "/me/saved-posts",
      transformResponse: (r: ApiEnvelope<Post[]>) => r.data ?? [],
    }),
  }),
});

export const {
  useGetLikeCountQuery,
  useHasLikedQuery,
  useLikePostMutation,
  useUnlikePostMutation,
  useSavePostMutation,
  useUnsavePostMutation,
  useGetSavedPostsQuery,
} = engagementApi;
