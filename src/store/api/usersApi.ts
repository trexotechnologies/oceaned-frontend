import { baseApi } from "./baseApi";
import type { ApiEnvelope, User } from "@/types/blog";

interface UsersResult {
  data: User[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}

interface CreateUserBody {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  roleId: number;
  phoneNumber?: string;
  country?: string;
}

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<
      UsersResult,
      { page?: number; limit?: number; search?: string; role?: string } | void
    >({
      query: (q) => {
        const params = new URLSearchParams();
        if (q?.page) params.set("page", String(q.page));
        if (q?.limit) params.set("limit", String(q.limit));
        if (q?.search) params.set("search", q.search);
        if (q?.role) params.set("role", q.role);
        const s = params.toString();
        return `/users${s ? `?${s}` : ""}`;
      },
      transformResponse: (r: ApiEnvelope<UsersResult>) => r.data,
      providesTags: [{ type: "User", id: "LIST" }],
    }),
    getUserStats: builder.query<{ total: number; active: number }, void>({
      query: () => "/users/stats",
      transformResponse: (r: ApiEnvelope<{ total: number; active: number }>) =>
        r.data,
      providesTags: [{ type: "User", id: "STATS" }],
    }),
    createUser: builder.mutation<User, CreateUserBody>({
      query: (body) => ({ url: "/users", method: "POST", body }),
      transformResponse: (r: ApiEnvelope<User>) => r.data,
      invalidatesTags: [
        { type: "User", id: "LIST" },
        { type: "User", id: "STATS" },
      ],
    }),
    updateUser: builder.mutation<User, { id: string; body: Partial<CreateUserBody> & { isActive?: boolean } }>({
      query: ({ id, body }) => ({ url: `/users/${id}`, method: "PUT", body }),
      transformResponse: (r: ApiEnvelope<User>) => r.data,
      invalidatesTags: [{ type: "User", id: "LIST" }],
    }),
    deleteUser: builder.mutation<void, string>({
      query: (id) => ({ url: `/users/${id}`, method: "DELETE" }),
      invalidatesTags: [
        { type: "User", id: "LIST" },
        { type: "User", id: "STATS" },
      ],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserStatsQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;
