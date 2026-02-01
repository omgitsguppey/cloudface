import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MoreVertical } from "lucide-react";

import { people, photos as allPhotos } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

export default function PersonDetailPage({ params }: { params: { id: string } }) {
  const person = people.find((p) => p.id === params.id);

  if (!person) {
    notFound();
  }

  const personPhotos = allPhotos.filter((photo) =>
    photo.peopleIds.includes(person.id)
  );

  return (
    <>
      <PageHeader title={person.name}>
        <Button variant="ghost" size="icon" asChild>
          <Link href="/people">
            <ArrowLeft />
            <span className="sr-only">Back to People</span>
          </Link>
        </Button>
        <div className="flex-grow" />
         <Button variant="ghost" size="icon">
            <MoreVertical />
            <span className="sr-only">More Options</span>
          </Button>
      </PageHeader>
      <main className="p-1">
        <div className="grid grid-cols-3 gap-1">
          {personPhotos.map((photo, index) => (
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
         {personPhotos.length === 0 && (
            <div className="col-span-3 mt-10 text-center text-muted-foreground">
                <p>No photos found for {person.name}.</p>
            </div>
        )}
      </main>
    </>
  );
}
