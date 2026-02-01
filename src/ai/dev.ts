import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-refined-face-groups.ts';
import '@/ai/flows/filter-nsfw-content.ts';
import '@/ai/flows/search-photos-and-videos.ts';