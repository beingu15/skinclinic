'use server';

/**
 * @fileOverview This file defines a Genkit flow to upscale before and after images using AI.
 *
 * It includes:
 * - upscaleImageFlow: The main flow for upscaling images.
 * - UpscaleImageInput: The input type for the upscaleImageFlow.
 * - UpscaleImageOutput: The output type for the upscaleImageFlow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UpscaleImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'The image to upscale, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      
    ),
});
export type UpscaleImageInput = z.infer<typeof UpscaleImageInputSchema>;

const UpscaleImageOutputSchema = z.object({
  upscaledImageDataUri: z
    .string()
    .describe('The upscaled image as a data URI.'),
});
export type UpscaleImageOutput = z.infer<typeof UpscaleImageOutputSchema>;

export async function upscaleImage(input: UpscaleImageInput): Promise<UpscaleImageOutput> {
  return upscaleImageFlow(input);
}

const upscaleImageFlow = ai.defineFlow(
  {
    name: 'upscaleImageFlow',
    inputSchema: UpscaleImageInputSchema,
    outputSchema: UpscaleImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.imageDataUri}},
        {text: 'upscale this image and enhance details'},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });
    if (!media || !media.url) {
      throw new Error('No upscaled image returned from the AI model.');
    }

    return {upscaledImageDataUri: media.url};
  }
);
