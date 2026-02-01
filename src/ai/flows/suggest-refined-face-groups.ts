'use server';

/**
 * @fileOverview A flow to suggest refined face groupings based on user input.
 *
 * - suggestRefinedFaceGroups - A function that handles the suggestion of refined face groupings.
 * - SuggestRefinedFaceGroupsInput - The input type for the suggestRefinedFaceGroups function.
 * - SuggestRefinedFaceGroupsOutput - The return type for the suggestRefinedFaceGroups function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRefinedFaceGroupsInputSchema = z.object({
  photoDataUris: z
    .array(z.string())
    .describe(
      'An array of photo data URIs, each as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      
    ),
  currentGroups: z.array(z.array(z.string())).describe('The current grouping of faces. Each inner array is a group of photoDataUris.'),
  refinementInstructions: z.string().describe('Instructions on how to refine the face groupings.  For example, \'These two faces are the same person.\' or \'These two faces are different people.\''),
});
export type SuggestRefinedFaceGroupsInput = z.infer<typeof SuggestRefinedFaceGroupsInputSchema>;

const SuggestRefinedFaceGroupsOutputSchema = z.object({
  refinedGroups: z.array(z.array(z.string())).describe('The AI suggested refined grouping of faces based on the input and instructions.'),
  reasoning: z.string().describe('The AI reasoning for the refined grouping.'),
});
export type SuggestRefinedFaceGroupsOutput = z.infer<typeof SuggestRefinedFaceGroupsOutputSchema>;

export async function suggestRefinedFaceGroups(input: SuggestRefinedFaceGroupsInput): Promise<SuggestRefinedFaceGroupsOutput> {
  return suggestRefinedFaceGroupsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRefinedFaceGroupsPrompt',
  input: {schema: SuggestRefinedFaceGroupsInputSchema},
  output: {schema: SuggestRefinedFaceGroupsOutputSchema},
  prompt: `You are an AI assistant that helps users refine face groupings in photos.

You are given a set of photos, their current groupings, and instructions on how to refine the groupings.

Your goal is to suggest a refined grouping of faces based on the input and instructions, and to explain your reasoning.

Current Groups:
{{#each currentGroups}}
  Group {{@index}}:
  {{#each this}}
    - {{this}}
  {{/each}}
{{/each}}

Refinement Instructions: {{{refinementInstructions}}}

Photos:
{{#each photoDataUris}}
  Photo {{@index}}: {{media url=this}}
{{/each}}


SuggestRefinedFaceGroupsOutputSchema:
{{json (jsonSchema SuggestRefinedFaceGroupsOutputSchema)}}

Refined Groups:`, 
});

const suggestRefinedFaceGroupsFlow = ai.defineFlow(
  {
    name: 'suggestRefinedFaceGroupsFlow',
    inputSchema: SuggestRefinedFaceGroupsInputSchema,
    outputSchema: SuggestRefinedFaceGroupsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
