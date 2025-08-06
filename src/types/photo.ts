export interface Photo {
  id: string;
  url: string;
  date: string;
  alt: string;
  width: number;
  height: number;
  publicId: string;
}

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

export function transformCloudinaryPhoto(
  cloudinaryPhoto: CloudinaryPhoto
): Photo {
  return {
    id: cloudinaryPhoto.public_id,
    url: cloudinaryPhoto.secure_url,
    date: cloudinaryPhoto.created_at,
    alt: `Photo taken on ${new Date(
      cloudinaryPhoto.created_at
    ).toLocaleDateString()}`,
    width: cloudinaryPhoto.width,
    height: cloudinaryPhoto.height,
    publicId: cloudinaryPhoto.public_id,
  };
}
