import { baseApi } from "./baseApi";
import type { ApiEnvelope, Comment } from "@/types/blog";

export const commentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getComments: builder.query<Comment[], string>({
      query: (postId) => `/posts/${postId}/comments`,
      transformResponse: (r: ApiEnvelope<Comment[]>) => r.data ?? [],
      providesTags: (_r, _e, postId) => [{ type: "Comment", id: postId }],
    }),
    createComment: builder.mutation<
      Comment,
      { postId: string; content: string; parent_id?: string }
    >({
      query: ({ postId, ...body }) => ({
        url: `/posts/${postId}/comments`,
        method: "POST",
        body,
      }),
      transformResponse: (r: ApiEnvelope<Comment>) => r.data,
      invalidatesTags: (_r, _e, { postId }) => [{ type: "Comment", id: postId }],
    }),
    reactToComment: builder.mutation<
      unknown,
      { commentId: string; postId: string; type: "LIKE" | "DISLIKE" }
    >({
      query: ({ commentId, type }) => ({
        url: `/comments/${commentId}/react`,
        method: "POST",
        body: { type },
      }),
      invalidatesTags: (_r, _e, { postId }) => [{ type: "Comment", id: postId }],
    }),
    deleteComment: builder.mutation<unknown, { commentId: string; postId: string }>({
      query: ({ commentId }) => ({
        url: `/comments/${commentId}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { postId }) => [{ type: "Comment", id: postId }],
    }),
    reportComment: builder.mutation<
      unknown,
      { commentId: string; reason: string }
    >({
      query: ({ commentId, reason }) => ({
        url: `/comments/${commentId}/report`,
        method: "POST",
        body: { reason },
      }),
    }),
    // Admin moderation
    getReportedComments: builder.query<unknown[], void>({
      query: () => "/reports/comments",
      transformResponse: (r: ApiEnvelope<unknown[]>) => r.data ?? [],
      providesTags: ["Report"],
    }),
    resolveReport: builder.mutation<unknown, string>({
      query: (reportId) => ({
        url: `/reports/comments/${reportId}/resolve`,
        method: "PATCH",
      }),
      invalidatesTags: ["Report"],
    }),
  }),
});

export const {
  useGetCommentsQuery,
  useCreateCommentMutation,
  useReactToCommentMutation,
  useDeleteCommentMutation,
  useReportCommentMutation,
  useGetReportedCommentsQuery,
  useResolveReportMutation,
} = commentsApi;
