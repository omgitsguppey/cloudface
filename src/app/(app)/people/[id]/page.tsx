import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { getPhotos, people } from "@/lib/data"; // Import the function, not the missing array
import { Button } from "@/components/ui/button";

// Next.js 15+ treats params as a Promise
interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PersonPage({ params }: PageProps) {
  // 1. Unwrap the params
  const { id } = await params;
  
  // 2. Find the person (from our static list for now)
  const person = people.find((p) => p.id === id);

  if (!person) {
    notFound();
  }

  // 3. Fetch all photos from DB
  const allPhotos = await getPhotos();
  
  // 4. Filter for this person
  // (Note: This will be empty for now because our new DB data has 'peopleIds: []')
  const personPhotos = allPhotos.filter((photo) => photo.peopleIds.includes(id));

  return (
    <>
      <PageHeader title={person.name} />
      <main className="p-6">
        <Button variant="ghost" asChild className="mb-6 -ml-2 text-muted-foreground">
          <Link href="/people">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to People
          </Link>
        </Button>

        {/* PROFILE HEADER */}
        <div className="flex flex-col items-center mb-8 animate-in fade-in-50 zoom-in-95">
           <div className="relative w-32 h-32 mb-4">
              <Image 
                src={person.avatarUrl} 
                alt={person.name}
                fill
                className="rounded-full object-cover border-4 border-gray-800 shadow-xl"
              />
            </div>
            <h1 className="text-3xl font-bold">{person.name}</h1>
            <p className="text-muted-foreground mt-1">{personPhotos.length} photos found</p>
        </div>

        {/* PHOTOS GRID */}
        <div className="grid grid-cols-3 gap-1">
          {personPhotos.map((photo) => (
            <div key={photo.id} className="relative aspect-square bg-gray-900 rounded-md overflow-hidden">
              <Image
                src={photo.url}
                alt={photo.alt}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
        
        {/* EMPTY STATE */}
        {personPhotos.length === 0 && (
           <div className="text-center py-12 text-gray-500 bg-gray-900/30 rounded-xl border border-dashed border-gray-800">
             <p className="font-medium">No photos tagged with {person.name} yet.</p>
             <p className="text-xs mt-2 opacity-60">(Face grouping logic is coming in V2!)</p>
           </div>
        )}
      </main>
    </>
  );
}
