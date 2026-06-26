type FetchStrapiOptions = {
  token?: string;
  params?: Record<string, string | number | boolean | undefined>;
  signal?: AbortSignal;
};

const strapiUrl =
  import.meta.env.VITE_STRAPI_URL ??
  import.meta.env.NEXT_PUBLIC_STRAPI_URL ??
  "http://localhost:1337";

export async function fetchStrapi<T>(endpoint: string, options: FetchStrapiOptions = {}): Promise<T | null> {
  const url = new URL(endpoint.startsWith("/api") ? endpoint : `/api/${endpoint}`, strapiUrl);

  Object.entries(options.params ?? {}).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });

  try {
    const response = await fetch(url.toString(), {
      headers: options.token ? { Authorization: `Bearer ${options.token}` } : undefined,
      signal: options.signal,
    });

    if (!response.ok) {
      return null;
    }

    const json = await response.json();
    return json.data ?? json;
  } catch {
    return null;
  }
}

export async function submitStrapi<TBody extends Record<string, unknown>, TResponse = unknown>(
  endpoint: string,
  body: TBody
): Promise<TResponse | null> {
  const url = new URL(endpoint.startsWith("/api") ? endpoint : `/api/${endpoint}`, strapiUrl);

  try {
    const response = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data: body }),
    });

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch {
    return null;
  }
}
