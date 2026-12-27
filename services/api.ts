const API_URL = process.env.NEXT_PUBLIC_API_URL;

/** A backend that does not answer fails the request instead of holding the page. */
const REQUEST_TIMEOUT_MS = 15_000;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function api<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const url = `${API_URL}${endpoint}`;

  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();

    throw new ApiError(
      response.status,
      `API request failed: ${response.status} ${response.statusText} - ${url}\n${errorBody}`,
    );
  }

  return response.json();
}
