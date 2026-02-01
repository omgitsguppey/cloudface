import { PlaceHolderImages } from './placeholder-images';

type Photo = {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
  peopleIds: string[];
};

type Person = {
  id: string;
  name: string;
  avatarUrl: string;
  photoCount: number;
};

const getPlaceholderImage = (id: string) => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  if (!img) {
    // Fallback for safety, though this shouldn't happen with correct data
    return { imageUrl: 'https://picsum.photos/seed/error/400/400', description: 'Error' };
  }
  return img;
};

// Extract width and height from picsum URL
const getDimsFromUrl = (url: string) => {
    const parts = url.split('/');
    const height = parseInt(parts.pop() || '400');
    const width = parseInt(parts.pop() || '400');
    return { width, height };
}

export const people: Person[] = [
  { id: '1', name: 'Alex Doe', avatarUrl: getPlaceholderImage('person_1').imageUrl, photoCount: 3 },
  { id: '2', name: 'Jamie Smith', avatarUrl: getPlaceholderImage('person_2').imageUrl, photoCount: 2 },
  { id: '3', name: 'Sam Jones', avatarUrl: getPlaceholderImage('person_3').imageUrl, photoCount: 4 },
  { id: '4', name: 'Taylor Brown', avatarUrl: getPlaceholderImage('person_4').imageUrl, photoCount: 2 },
  { id: '5', name: 'Morgan Lee', avatarUrl: getPlaceholderImage('person_5').imageUrl, photoCount: 1 },
  { id: '6', name: 'Casey Williams', avatarUrl: getPlaceholderImage('person_6').imageUrl, photoCount: 3 },
];

const galleryImageIds = Array.from({ length: 12 }, (_, i) => `gallery_${i + 1}`);

const assignPeopleToPhotos = (photoId: string): string[] => {
    const photoNum = parseInt(photoId.split('_')[1]);
    const assigned: string[] = [];
    if ([1, 5, 9].includes(photoNum)) assigned.push('1'); // Alex
    if ([2, 9].includes(photoNum)) assigned.push('2'); // Jamie
    if ([3, 7, 10, 12].includes(photoNum)) assigned.push('3'); // Sam
    if ([4, 12].includes(photoNum)) assigned.push('4'); // Taylor
    if ([6].includes(photoNum)) assigned.push('5'); // Morgan
    if ([8, 11, 12].includes(photoNum)) assigned.push('6'); // Casey
    return assigned;
}


export const photos: Photo[] = galleryImageIds.map(id => {
    const placeholder = getPlaceholderImage(id);
    const { width, height } = getDimsFromUrl(placeholder.imageUrl);
    return {
        id,
        url: placeholder.imageUrl,
        alt: placeholder.description,
        width,
        height,
        peopleIds: assignPeopleToPhotos(id)
    }
});

export const user = {
    name: "Demo User",
    email: "user@example.com",
    avatarUrl: getPlaceholderImage('user_avatar').imageUrl,
    storage: {
        used: 0.78, // GB
        total: 1.0, // GB
    }
}
