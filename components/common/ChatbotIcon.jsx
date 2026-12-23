import { Bot } from "lucide-react";

export default function ChatbotIcon() {
  return (
    <div role="img" aria-label="Chatbot coming soon" title="Chatbot coming soon" className="pointer-events-none fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-violet-400/30 bg-violet-700 text-white shadow-lg shadow-violet-950/25 sm:bottom-6 sm:right-6 sm:size-14">
      <Bot size={23} strokeWidth={1.9} aria-hidden="true" />
    </div>
  );
}
