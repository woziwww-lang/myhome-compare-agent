"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "./query-keys";

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, { ...init, headers: { "content-type": "application/json", ...init?.headers } });
  const json = await response.json();
  if (!response.ok || !json.ok) throw new Error(json.error?.message ?? "API error");
  return json.data;
}

export function useProperties() {
  return useQuery({ queryKey: queryKeys.properties, queryFn: () => api("/api/properties") });
}

export function useProperty(id: string) {
  return useQuery({ queryKey: queryKeys.property(id), queryFn: () => api(`/api/properties/${id}`), enabled: Boolean(id) });
}

export function useIngestUrl() {
  return useMutation({ mutationFn: (url: string) => api("/api/properties/ingest-url", { method: "POST", body: JSON.stringify({ url }) }) });
}

export function useSaveProperty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: unknown) => api("/api/properties", { method: "POST", body: JSON.stringify(payload) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.properties })
  });
}

export function useAnalyzeProperty(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api(`/api/properties/${id}/analyze`, { method: "POST" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.property(id) })
  });
}

export function useGenerateComparison() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: unknown) => api("/api/comparisons/generate", { method: "POST", body: JSON.stringify(payload) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.comparisons })
  });
}
