import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { RootState } from "../index";
import { logout, setTokens } from "../slices/authSlice";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8002/api/v1";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) headers.set("authorization", `Bearer ${token}`);
    return headers;
  },
});

/**
 * Wraps the base query so a 401 transparently attempts a token refresh once,
 * then retries the original request. On failure the user is logged out.
 */
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshToken = (api.getState() as RootState).auth.refreshToken;
    if (refreshToken) {
      const refresh = await rawBaseQuery(
        {
          url: "/auth/refresh",
          method: "POST",
          body: { refreshToken },
        },
        api,
        extraOptions,
      );

      const data = (refresh.data as { data?: { accessToken: string; refreshToken: string } })?.data;
      if (data?.accessToken) {
        api.dispatch(
          setTokens({
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
          }),
        );
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        api.dispatch(logout());
      }
    } else {
      api.dispatch(logout());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Post",
    "Category",
    "Tag",
    "Comment",
    "Like",
    "User",
    "School",
    "Program",
    "Scholarship",
    "Application",
    "Me",
    "Report",
  ],
  endpoints: () => ({}),
});

/** Unwraps the backend `{ success, message, data }` envelope. */
export function unwrap<T>(response: { data: T }): T {
  return response.data;
}
