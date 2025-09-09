const prefix = import.meta.env.VITE_BACKEND_API_PATH;

export const postRequest = async <TResponse, TBody>(
  apiPath: string,
  body: TBody
): Promise<TResponse> => {
  const res = await fetch(`${prefix}/${apiPath}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return data;
};
