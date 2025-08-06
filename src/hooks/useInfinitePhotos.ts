import { useState, useEffect, useCallback } from "react";
import { Photo, PhotosResponse, transformCloudinaryPhoto } from "@/types/photo";

interface UseInfinitePhotosReturn {
  photos: Photo[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  refresh: () => void;
}

export function useInfinitePhotos(): UseInfinitePhotosReturn {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [nextCursor, setNextCursor] = useState<string | undefined>();
  const [initialLoad, setInitialLoad] = useState(true);

  const fetchPhotos = useCallback(
    async (cursor?: string, reset = false) => {
      if (loading) return;

      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        params.append("limit", "10");
        if (cursor) {
          params.append("cursor", cursor);
        }

        const response = await fetch(`/api/photos?${params.toString()}`);

        if (!response.ok) {
          throw new Error("Failed to fetch photos");
        }

        const data: PhotosResponse = await response.json();

        const transformedPhotos = data.photos.map(transformCloudinaryPhoto);

        if (reset) {
          setPhotos(transformedPhotos);
        } else {
          setPhotos((prev) => [...prev, ...transformedPhotos]);
        }

        setNextCursor(data.nextCursor);
        setHasMore(data.hasMore);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    },
    [loading]
  );

  const loadMore = useCallback(() => {
    if (hasMore && !loading) {
      fetchPhotos(nextCursor);
    }
  }, [hasMore, loading, nextCursor, fetchPhotos]);

  const refresh = useCallback(() => {
    setPhotos([]);
    setNextCursor(undefined);
    setHasMore(true);
    setError(null);
    fetchPhotos(undefined, true);
  }, [fetchPhotos]);

  // Initial load
  useEffect(() => {
    if (initialLoad) {
      setInitialLoad(false);
      fetchPhotos(undefined, true);
    }
  }, [initialLoad, fetchPhotos]);

  return {
    photos,
    loading,
    error,
    hasMore,
    loadMore,
    refresh,
  };
}
