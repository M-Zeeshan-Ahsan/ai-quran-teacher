import { askAI } from "./services/ai.service.js";

const main = async () => {
  const answer = await askAI("What is React.js in one sentence?");

  console.log("AI:", answer);
};

main().catch(console.error);
