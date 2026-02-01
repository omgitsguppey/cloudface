import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { ref, getDownloadURL } from "firebase/storage";
import { db, storage } from "./ai";

// KEEPING THE TYPES SAFE
export type Photo = {
  id: string;
  url: string;
  title: string;
  alt: string;
  width: number;
  height: number;
  peopleIds: string[];
  faces: number;
};

export type Person = {
  id: string;
  name: string;
  avatarUrl: string;
  photoCount: number;
};

// 1. REAL PHOTO FETCHING (Async)
// We use a function now because we are fetching from the cloud
export async function getPhotos(): Promise<Photo[]> {
  try {
    const photosCol = collection(db, "photos");
    const q = query(photosCol, orderBy("processedAt", "desc"));
    const snapshot = await getDocs(q);

    const photos: Photo[] = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data();
        // Get the secure download URL from Storage
        const storageRef = ref(storage, data.filePath);
        const url = await getDownloadURL(storageRef);

        return {
          id: doc.id,
          url: url,
          title: data.description || "Processing...", // Gemini Description
          alt: data.description || "CloudFace Photo",
          width: 500, // Default aspect ratio for grid
          height: 500, // Default aspect ratio for grid
          peopleIds: [], // Face grouping coming soon
          faces: data.faceCount || 0
        };
      })
    );

    return photos;
  } catch (error) {
    console.error("Error fetching photos:", error);
    return [];
  }
}

// 2. SAFE PLACEHOLDERS (So the UI doesn't crash)
// We'll wire these up to the real DB in the next sprint
export const people: Person[] = [
    { id: '1', name: 'You', avatarUrl: 'https://ui-avatars.com/api/?name=You', photoCount: 0 }
];

export const user = {
    name: "Demo User",
    email: "user@example.com",
    avatarUrl: "https://ui-avatars.com/api/?name=Demo+User",
    storage: {
        used: 0.1, // GB
        total: 5.0, // 5GB Pro Limit
    }
};