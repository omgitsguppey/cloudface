import { Search as SearchIcon } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const searchSuggestions = [
    "Sunsets",
    "Beach trips 2023",
    "Birthday parties",
    "Photos with Alex",
    "Videos of my dog",
    "New York City",
];


export default function SearchPage() {
  return (
    <>
      <PageHeader title="Search" />
      <main className="p-4 space-y-6">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search photos and videos..." className="pl-10 h-12 text-lg" />
        </div>

        <div>
            <h2 className="text-md font-semibold text-muted-foreground mb-3">Suggestions</h2>
            <div className="flex flex-wrap gap-2">
                {searchSuggestions.map((suggestion) => (
                    <Button key={suggestion} variant="secondary" size="sm" className="rounded-full">
                        {suggestion}
                    </Button>
                ))}
            </div>
        </div>
      </main>
    </>
  );
}
