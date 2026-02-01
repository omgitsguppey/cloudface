import { getPhotos, people } from "@/lib/data"; 
import Image from "next/image";
import Link from "next/link"; // Kept this for navigation
import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function PeoplePage() {
  // 1. Fetch real data from Firestore
  const photos = await getPhotos(); 
  
  return (
    <>
      <PageHeader title="People" />
      <main className="p-6">
        
        {/* PEOPLE SECTION (Still static for safety) */}
        <h2 className="text-xl font-bold mb-4">Detected People</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {people.map((person) => (
            <div key={person.id} className="flex flex-col items-center p-4 bg-secondary/20 rounded-xl">
              <div className="relative w-24 h-24 mb-2">
                <Image 
                  src={person.avatarUrl} 
                  alt={person.name}
                  fill
                  className="rounded-full object-cover border-2 border-gray-700"
                />
              </div>
              <span className="font-medium">{person.name}</span>
              <span className="text-xs text-gray-400">{person.photoCount} photos</span>
            </div>
          ))}
        </div>

        {/* RECENT PHOTOS (Real Data from DB) */}
        <h2 className="text-xl font-bold mb-4">Recent Uploads</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div key={photo.id} className="relative aspect-square bg-gray-900 rounded-lg overflow-hidden border border-gray-800 group">
               <Image
                 src={photo.url}
                 alt={photo.alt}
                 fill
                 className="object-cover transition-transform group-hover:scale-105"
               />
               <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                 <p className="text-xs text-white font-medium truncate">{photo.title}</p>
                 <div className="flex justify-between items-center mt-1">
                    <p className="text-[10px] text-gray-400">{photo.faces} faces</p>
                    <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded">AI Analyzed</span>
                 </div>
               </div>
            </div>
          ))}
          
          {photos.length === 0 && (
             <div className="col-span-full flex flex-col items-center justify-center py-16 text-gray-500 border-2 border-dashed border-gray-800 rounded-xl">
               <p>No photos found in the database.</p>
               <p className="text-sm">Go to the Dashboard to upload your first face!</p>
             </div>
          )}
        </div>
      </main>
    </>
  );
}
