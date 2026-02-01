'use server';

/**
 * @fileOverview Implements AI-powered smart search for photos and videos based on content and metadata.
 *
 * - searchPhotosAndVideos - A function that accepts a search query and returns relevant media.
 * - SearchPhotosAndVideosInput - The input type for the searchPhotosAndVideos function.
 * - SearchPhotosAndVideosOutput - The return type for the searchPhotosAndVideos function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchPhotosAndVideosInputSchema = z.object({
  query: z.string().describe('The search query to use for finding relevant photos and videos.'),
});
export type SearchPhotosAndVideosInput = z.infer<typeof SearchPhotosAndVideosInputSchema>;

const SearchPhotosAndVideosOutputSchema = z.object({
  results: z.array(z.string()).describe('A list of URLs for photos and videos matching the search query.'),
});
export type SearchPhotosAndVideosOutput = z.infer<typeof SearchPhotosAndVideosOutputSchema>;

export async function searchPhotosAndVideos(input: SearchPhotosAndVideosInput): Promise<SearchPhotosAndVideosOutput> {
  return searchPhotosAndVideosFlow(input);
}

const searchPhotosAndVideosPrompt = ai.definePrompt({
  name: 'searchPhotosAndVideosPrompt',
  input: {schema: SearchPhotosAndVideosInputSchema},
  output: {schema: SearchPhotosAndVideosOutputSchema},
  prompt: `You are an AI assistant designed to search for photos and videos based on a user's query.

  Given the following search query, identify relevant photos and videos.

  Query: {{{query}}}

  Return a JSON array of URLs for the photos and videos that match the query.  If there are no relevant results, return an empty array.
  Ensure that the URLs returned exist, and use your best judgement to determine if the media file contains the target information based on the query.
  `,
});

const searchPhotosAndVideosFlow = ai.defineFlow(
  {
    name: 'searchPhotosAndVideosFlow',
    inputSchema: SearchPhotosAndVideosInputSchema,
    outputSchema: SearchPhotosAndVideosOutputSchema,
  },
  async input => {
    const {output} = await searchPhotosAndVideosPrompt(input);
    return output!;
  }
);
