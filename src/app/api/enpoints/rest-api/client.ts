export type ApiResponse<T> = {
  error: boolean;
  message: string;
  data: T | null;
};

async function request<T>(method: string, url: string, body?: unknown): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return { error: true, message: result.error || "Something went wrong.", data: null };
    }

    return { error: false, message: result.message || "Success", data: result as T };
  } catch {
    return { error: true, message: "Network error. Please check your connection and try again.", data: null };
  }
}

export const GET = <T>(url: string) => request<T>("GET", url);
export const POST = <T>(url: string, body: unknown) => request<T>("POST", url, body);
