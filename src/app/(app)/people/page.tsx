import Image from "next/image";
import Link from "next/link";

import { PageHeader } from "@/components/page-header";
import { people } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function PeoplePage() {
  return (
    <>
      <PageHeader title="People" />
      <main className="p-4">
        <div className="grid grid-cols-3 gap-x-4 gap-y-6">
          {people.map((person) => (
            <Link href={`/people/${person.id}`} key={person.id} className="group flex flex-col items-center gap-2 text-center animate-in fade-in-0 zoom-in-95">
              <Avatar className="h-24 w-24 rounded-lg border-2 border-transparent transition-all group-hover:border-primary group-hover:shadow-lg">
                <AvatarImage src={person.avatarUrl} alt={person.name} className="rounded-lg" />
                <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{person.name}</p>
                <p className="text-xs text-muted-foreground">{person.photoCount} photos</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
