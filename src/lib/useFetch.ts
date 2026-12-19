"use client";

import { useEffect, useState } from "react";

type Result<T> = { url: string; data: T | null; error: string };

export function useFetch<T>(url: string) {
  const [result, setResult] = useState<Result<T> | null>(null);

  useEffect(() => {
    let active = true;

    fetch(url)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "ডেটা আনা যায়নি");
        return json;
      })
      .then((json) => active && setResult({ url, data: json, error: "" }))
      .catch((err: Error) => active && setResult({ url, data: null, error: err.message }));

    return () => {
      active = false;
    };
  }, [url]);

  const done = result?.url === url;
  return {
    data: done ? result.data : null,
    loading: !done,
    error: done ? result.error : "",
  };
}