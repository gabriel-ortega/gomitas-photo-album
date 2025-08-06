import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface CloudinaryPhoto {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  created_at: string;
  format: string;
  resource_type: string;
}

export interface PhotosResponse {
  photos: CloudinaryPhoto[];
  nextCursor?: string;
  hasMore: boolean;
}

export async function getPhotosFromCloudinary(
  cursor?: string,
  limit: number = 10
): Promise<PhotosResponse> {
  try {
    const folderName = process.env.CLOUDINARY_FOLDER_NAME;

    if (!folderName) {
      throw new Error("CLOUDINARY_FOLDER_NAME is not configured");
    }

    let searchQuery = cloudinary.search
      .expression(`folder:${folderName}`)
      .sort_by("created_at", "desc")
      .max_results(limit);

    if (cursor) {
      searchQuery = searchQuery.next_cursor(cursor);
    }

    const result = await searchQuery.execute();

    return {
      photos: result.resources,
      nextCursor: result.next_cursor,
      hasMore: !!result.next_cursor,
    };
  } catch (error) {
    console.error("Error fetching photos from Cloudinary:", error);
    throw new Error("Failed to fetch photos from Cloudinary");
  }
}
