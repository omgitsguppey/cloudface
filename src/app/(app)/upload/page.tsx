'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { PageHeader } from '@/components/page-header';
import { UploadCloud } from 'lucide-react';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please select a file to upload.',
        variant: 'destructive',
      });
      return;
    }

    setIsUploading(true);

    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsUploading(false);

    toast({
      title: 'Upload Successful',
      description: `${file.name} has been uploaded.`,
    });

    router.push('/photos');
  };

  return (
    <>
      <PageHeader title="Upload Photos" />
      <main className="p-4 md:p-6">
        <div className="flex flex-col items-center justify-center h-[50vh] border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
          <div className="space-y-4 text-center">
            <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
            <div className="text-lg font-semibold">
              Drag and drop your photos here
            </div>
            <div className="text-sm text-gray-500">or</div>
            <Input
              type="file"
              onChange={handleFileChange}
              className="max-w-xs mx-auto"
              accept="image/*"
            />
            <Button onClick={handleSubmit} disabled={!file || isUploading}>
              {isUploading ? 'Uploading...' : 'Upload'}
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}
