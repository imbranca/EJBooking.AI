import { tool } from 'ai';
import { z } from 'zod';

const API_URL = 'http://localhost:5116';

export const membershipTools = {
  getMemberships: tool({
    description:
      'Get all currently available membership plans from EJBooking.',

    inputSchema: z.object({}),

    execute: async () => {
      const response = await fetch(
        `${API_URL}/api/admin/membership?page=1&pageSize=10`
      );

      if (!response.ok) {
        throw new Error('Failed to retrieve memberships');
      }

      return await response.json();
    },
  }),
};