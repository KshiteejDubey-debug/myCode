// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting AI-generated images for the Avershine website.
 *
 * The flow takes a text description as input and returns a data URI of a generated image.
 *
 * @module ai/flows/ai-image-suggestions
 *
 * @interface AIGeneratedImageSuggestionsInput - The input type for the aiGeneratedImageSuggestions function.
 * @interface AIGeneratedImageSuggestionsOutput - The output type for the aiGeneratedImageSuggestions function, returns a base64 encoded image.
 * @function aiGeneratedImageSuggestions - A function that calls the aiGeneratedImageSuggestionsFlow with the input and returns the output.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIGeneratedImageSuggestionsInputSchema = z.object({
  imageDescription: z
    .string()
    .describe(
      'A description of the image to generate, e.g. bright Indian kitchen sink scene, young family using handwash, morning light, candid smiles, photorealistic.'
    ),
});
export type AIGeneratedImageSuggestionsInput = z.infer<
  typeof AIGeneratedImageSuggestionsInputSchema
>;

const AIGeneratedImageSuggestionsOutputSchema = z.object({
  imageDataUri: z
    .string()
    .describe('The generated image as a data URI (base64 encoded).'),
});
export type AIGeneratedImageSuggestionsOutput = z.infer<
  typeof AIGeneratedImageSuggestionsOutputSchema
>;

export async function aiGeneratedImageSuggestions(
  input: AIGeneratedImageSuggestionsInput
): Promise<AIGeneratedImageSuggestionsOutput> {
  return aiGeneratedImageSuggestionsFlow(input);
}

const aiGeneratedImageSuggestionsPrompt = ai.definePrompt({
  name: 'aiGeneratedImageSuggestionsPrompt',
  input: {schema: AIGeneratedImageSuggestionsInputSchema},
  output: {schema: AIGeneratedImageSuggestionsOutputSchema},
  prompt: `Generate an image based on the following description: {{{imageDescription}}}.`,
});

const aiGeneratedImageSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiGeneratedImageSuggestionsFlow',
    inputSchema: AIGeneratedImageSuggestionsInputSchema,
    outputSchema: AIGeneratedImageSuggestionsOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: input.imageDescription,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    return {imageDataUri: media.url!};
  }
);
