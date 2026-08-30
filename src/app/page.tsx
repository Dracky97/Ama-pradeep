"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Envelope } from "@/components/Envelope";
import { MusicToggle } from "@/components/MusicToggle";
import { Hero } from "@/components/Hero";
import { CoupleSection } from "@/components/CoupleSection";
import { StoryTimeline } from "@/components/StoryTimeline";
import { EventDetails } from "@/components/EventDetails";
import { Gallery } from "@/components/Gallery";
import { RSVP } from "@/components/RSVP";
import { Wishes } from "@/components/Wishes";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [opened, setOpened] = useState(false);

  return (
    <>
      <Envelope onOpen={() => setOpened(true)} />
      <MusicToggle start={opened} />

      {opened && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Hero />
          <CoupleSection />
          <StoryTimeline />
          <EventDetails />
          <Gallery />
          <Wishes />
          <RSVP />
          <Footer />
        </motion.main>
      )}
    </>
  );
}
