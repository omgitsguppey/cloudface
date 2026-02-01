import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { photos } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function PhotosPage() {
  return (
    <>
      <PageHeader title="Photos" />
      <main className="p-1">
        <div className="grid grid-cols-3 gap-1">
          {photos.map((photo, index) => (
            <div key={photo.id} className="relative aspect-square animate-in fade-in-0 zoom-in-95" style={{ animationDelay: `${index * 50}ms`}}>
              <Image
                src={photo.url}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 33vw, 150px"
                className="rounded-md object-cover"
                data-ai-hint={photo.url.split('/').pop()}
              />
            </div>
          ))}
        </div>
      </main>
      <Button asChild className="fixed bottom-20 right-4 z-10 h-14 w-14 rounded-full shadow-lg" style={{ right: 'calc(50% - 224px + 1rem)' }}>
        <Link href="#">
          <Plus className="h-6 w-6" />
          <span className="sr-only">Upload Photos</span>
        </Link>
      </Button>
    </>
  );
}
