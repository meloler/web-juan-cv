"use client";

import { useState } from "react";
import NavBar from "@/components/layout/NavBar";
import KeynoteScrollStage from "@/components/story/KeynoteScrollStage";
import ProjectsScrollDeck from "@/components/story/ProjectsScrollDeck";
import ClosingReveal from "@/components/story/ClosingReveal";
import ContactSection from "@/components/contact/ContactSection";
import ChatWidget from "@/components/chat/ChatWidget";
import type { VisitorMode } from "@/data/portfolio";

export default function Home() {
  const [visitorMode, setVisitorMode] = useState<VisitorMode>("empresa");
  const [prefilledMessage, setPrefilledMessage] = useState("");

  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#050608] text-[#f2f4f8]">
      <NavBar />
      <KeynoteScrollStage />
      <ProjectsScrollDeck />
      <ClosingReveal />
      <ContactSection
        mode={visitorMode}
        onModeChange={setVisitorMode}
        prefilledMessage={prefilledMessage}
        onPrefilledMessageChange={setPrefilledMessage}
      />
      <ChatWidget />
    </main>
  );
}
