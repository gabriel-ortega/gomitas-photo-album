"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInfinitePhotos } from "@/hooks/useInfinitePhotos";
import PhotoCard from "./PhotoCard";
import LoadingSpinner, { PhotoSkeleton } from "./LoadingSpinner";

export default function InfinitePhotoGrid() {
  const { photos, loading, error, hasMore, loadMore } = useInfinitePhotos();
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for infinite scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (target.isIntersecting && hasMore && !loading) {
          loadMore();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "100px",
      }
    );

    const currentRef = loadMoreRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasMore, loading, loadMore]);

  if (error) {
    return (
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-red-800 mb-2">
                Error Loading Photos
              </h3>
              <p className="text-red-600 mb-4">{error}</p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="max-w-7xl mx-auto">
        {/* Photo Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8">
          {photos.map((photo, index) => (
            <PhotoCard key={photo.id} photo={photo} index={index} />
          ))}

          {/* Loading Skeletons */}
          {loading && photos.length === 0 && (
            <>
              {Array.from({ length: 3 }).map((_, index) => (
                <PhotoSkeleton key={`skeleton-${index}`} />
              ))}
            </>
          )}
        </div>

        {/* Load More Trigger */}
        <div ref={loadMoreRef} className="mt-8">
          {loading && photos.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center py-8"
            >
              <LoadingSpinner size="lg" />
            </motion.div>
          )}

          {!hasMore && photos.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <p className="text-slate-500">
                You have reached the end of your photo collection ✨
              </p>
            </motion.div>
          )}
        </div>

        {/* Empty State */}
        {!loading && photos.length === 0 && !error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-8">
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                No Photos Found
              </h3>
              <p className="text-slate-600 mb-4">
                No photos were found in your folder.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
