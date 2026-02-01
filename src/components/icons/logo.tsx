import { Sparkles } from "lucide-react";

export function Logo({ large = false }: { large?: boolean }) {
  return (
    <div className="flex items-center gap-2 text-foreground">
      <Sparkles className={`${large ? 'h-10 w-10' : 'h-8 w-8'} text-primary`} />
      <h1 className={`${large ? 'text-4xl' : 'text-2xl'} font-bold font-headline`}>
        CloudFace
      </h1>
    </div>
  );
}
