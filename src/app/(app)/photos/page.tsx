import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { getPhotos } from "@/lib/data"; // Fetching from the real DB
import { Button } from "@/components/ui/button";

export default async function PhotosPage() {
  // 1. Fetch real data from Firestore
  const photos = await getPhotos();

  return (
    <>
      <PageHeader title="Photos" />
      <main className="p-1 pb-32"> {/* Padding for the fixed button */}
        
        {/* THE REAL GRID */}
        <div className="grid grid-cols-3 gap-1">
          {photos.map((photo, index) => (
            <div 
              key={photo.id} 
              className="relative aspect-square animate-in fade-in-0 zoom-in-95 bg-gray-900 rounded-md overflow-hidden" 
              style={{ animationDelay: `${index * 50}ms`}}
            >
              <Image
                src={photo.url}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 33vw, 150px"
                className="object-cover"
              />
              {/* Optional: Tiny overlay to show it's working */}
              <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </div>

        {/* EMPTY STATE (If no photos exist yet) */}
        {photos.length === 0 && (
          <div className="flex flex-col items-center justify-center h-[50vh] text-gray-500">
            <p>No photos yet.</p>
            <p className="text-sm">Hit the + button to upload!</p>
          </div>
        )}
      </main>

      {/* UPLOAD BUTTON - NOW WIRED UP ⚡️ */}
      <Button asChild className="fixed bottom-24 right-6 z-50 h-14 w-14 rounded-full shadow-xl shadow-black/50">
        <Link href="/upload"> 
          <Plus className="h-6 w-6" />
          <span className="sr-only">Upload Photos</span>
        </Link>
      </Button>
    </>
  );
}
