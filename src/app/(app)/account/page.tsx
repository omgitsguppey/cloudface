import Link from "next/link";
import { ChevronRight, LogOut, Palette, Shield, UploadCloud } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { user } from "@/lib/data";

export default function AccountPage() {
    const storagePercentage = (user.storage.used / user.storage.total) * 100;

  return (
    <>
      <PageHeader title="Account" />
      <main className="p-4 space-y-8">
        <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-muted-foreground">{user.email}</p>
            </div>
        </div>
        
        <div className="space-y-4 rounded-lg border bg-card p-4">
            <div className="flex justify-between items-center">
                <h3 className="font-semibold">Storage</h3>
                <Button variant="link" asChild><Link href="#">Buy Storage</Link></Button>
            </div>
            <Progress value={storagePercentage} />
            <p className="text-sm text-muted-foreground text-center">
                {user.storage.used.toFixed(2)} GB of {user.storage.total.toFixed(2)} GB used
            </p>
        </div>

        <div className="space-y-2">
            <h3 className="text-md font-semibold text-muted-foreground px-2">Settings</h3>
            <div className="flex flex-col">
                <SettingsLink icon={UploadCloud} text="Cloud Sync" />
                <SettingsLink icon={Palette} text="Appearance" />
                <SettingsLink icon={Shield} text="Privacy & Security" />
            </div>
        </div>
        
        <div className="pt-4">
             <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive" asChild>
                <Link href="/login">
                    <LogOut className="mr-2 h-5 w-5" />
                    <span>Log Out</span>
                </Link>
            </Button>
        </div>

      </main>
    </>
  );
}

function SettingsLink({ icon: Icon, text }: { icon: React.ElementType, text: string }) {
    return (
        <Link href="#" className="flex items-center justify-between p-3 rounded-lg hover:bg-accent">
            <div className="flex items-center gap-4">
                <Icon className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">{text}</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </Link>
    )
}
