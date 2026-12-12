"use client";

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_CMS_CONTENT, type CmsContent } from "./cmsTypes";

export function useCms() {
  const [cms, setCms] = useState<CmsContent>(DEFAULT_CMS_CONTENT);
  const [backend, setBackend] = useState<"firebase" | "local">("local");
  const [loaded, setLoaded] = useState(false);

  const reload = useCallback(() => {
    fetch("/api/cms")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.content) setCms(data.content);
        if (data?.backend) setBackend(data.backend);
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { cms, setCms, backend, loaded, reload };
}
