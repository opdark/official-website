import messages from "@/messages/en.json";

export default function HomePage() {
  return (
    <main>
      <h1 className="font-heading text-h1 font-bold text-opdark-navy">
        {messages.common.siteName}
      </h1>
      <p className="text-body text-warm-grey">{messages.pages.home}</p>
    </main>
  );
}
