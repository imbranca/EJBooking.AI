import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import "dotenv/config";
import { chat } from "./services/ai.service";

// export async function chat(message: string){
//   const result = await generateText({
//     model: openai("gpt-6-luna"),
//     system: `
//       You are the EJBooking virtual assistant.
//       Help users with memberships, bookings
//       and general judo gym information.
//     `,
//     prompt: message
//   });

//   return {
//     response: result.text
//   };
// };


async function main() {
  try {
    const response = await chat("Can you send me the ifnromation to my email? seb@gmail.com");
    console.log(response);
  } catch (error) {
    console.error(error);
  }
}


main();
//chat("W")