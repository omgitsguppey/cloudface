'use server';

/**
 * @fileOverview A flow to detect and filter NSFW content.
 *
 * - filterNSFWContent - A function that handles the NSFW content filtering process.
 * - FilterNSFWContentInput - The input type for the filterNSFWContent function.
 * - FilterNSFWContentOutput - The return type for the filterNSFWContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilterNSFWContentInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "A photo or video, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type FilterNSFWContentInput = z.infer<typeof FilterNSFWContentInputSchema>;

const FilterNSFWContentOutputSchema = z.object({
  isNSFW: z.boolean().describe('Whether the content is NSFW or not.'),
  confidence: z.number().describe('The confidence score of the NSFW detection.'),
});
export type FilterNSFWContentOutput = z.infer<typeof FilterNSFWContentOutputSchema>;

export async function filterNSFWContent(input: FilterNSFWContentInput): Promise<FilterNSFWContentOutput> {
  return filterNSFWContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterNSFWContentPrompt',
  input: {schema: FilterNSFWContentInputSchema},
  output: {schema: FilterNSFWContentOutputSchema},
  prompt: `You are an AI content moderation expert.

You will determine if the provided media content is not safe for work (NSFW).

Respond with a boolean value for isNSFW, where true indicates the content is NSFW, and false indicates it is safe.
Also, provide a confidence score between 0 and 1 indicating the certainty of your determination.

Content: {{media url=mediaDataUri}}`,
});

const filterNSFWContentFlow = ai.defineFlow(
  {
    name: 'filterNSFWContentFlow',
    inputSchema: FilterNSFWContentInputSchema,
    outputSchema: FilterNSFWContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
