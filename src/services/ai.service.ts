import { generateText, stepCountIs } from 'ai';
import { openai } from '@ai-sdk/openai';

import { membershipTools } from '../tools/membership.tools';

export async function chat(message: string) {
  const result = await generateText({
    model: openai('gpt-6-luna'),
    system: `
      You are the EJBooking virtual assistant.

      Help users understand memberships and bookings.

      When users ask about available memberships,
      use the getMemberships tool.

      Never invent membership prices or benefits.
      Only provide information returned by the API.
    `,

    prompt: message,

    tools: membershipTools,

    stopWhen: stepCountIs(5),
  });

  return result.text;
}