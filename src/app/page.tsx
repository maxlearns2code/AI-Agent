import Link from "next/link";
import Image from "next/image";
import mayaImg from "./images/mayai.png"; // Adjust the path if needed

export const metadata = {
  title: "Maya AI Agent Demo | Google Cloud AI Hackathon",
  description:
    "Meet Maya, our AI Agent! Experience Maya's customer chat or explore the developer dashboard at the Google Cloud AI Hackathon.",
};

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground px-4">
      <div className="bg-card rounded-2xl shadow-lg p-10 flex flex-col items-center max-w-xl w-full">
        {/* Maya's Avatar */}
        <div className="mb-6">
          <Image
            src={mayaImg}
            alt="Maya AI Agent"
            width={400}
            height={200}
            className="rounded-full object-cover"
            priority
          />
        </div>
        <h1 className="text-4xl font-bold mb-2 text-balance text-center">
          May-AI, the friendly digital agent.
        </h1>
        <p className="text-lg mb-8 text-muted-foreground text-center">
          <span className="font-semibold">
            It’s more than just a chatbot, it’s a symbol of thoughtful innovation and human-driven AI.
          </span>
          <br />
          Explore our demo by choosing an interface below.
        </p>
        <div className="flex gap-6 w-full justify-center">
          <Link
            href="/chat"
            className="px-6 py-3 rounded-lg text-lg font-semibold shadow transition bg-primary text-primary-foreground hover:bg-primary/80 text-center"
          >
            Customer Chat
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-lg text-lg font-semibold shadow transition bg-secondary text-secondary-foreground hover:bg-secondary/80 text-center"
          >
            Developer Dashboard
          </Link>
        </div>
        <div className="mt-8 text-sm text-muted-foreground text-center">
          Demo for <span className="font-semibold">Google Cloud AI Hackathon</span> 2025
        </div>
      </div>
    </main>
  );
}
