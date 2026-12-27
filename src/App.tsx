/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CreativeIdeasSection } from './components/CreativeIdeasSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LettersSection } from './components/LettersSection';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { StorySection } from './components/StorySection';
import { KeepsakeState, PhotoMemory, TimeCapsule } from './types/keepsake';
import { loadKeepsake, saveKeepsake } from './utils/storage';

export default function App() {
  const [state, setState] = useState<KeepsakeState>(() => loadKeepsake());
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMemory | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveKeepsake(state);
  }, [state]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2800);
  };

  const handleOpenLetter = (id: string) => {
    setState((prev) => ({
      ...prev,
      letters: prev.letters.map((l) => (l.id === id ? { ...l, isOpened: true } : l)),
    }));
  };

  const handleAddCapsule = (capsule: Omit<TimeCapsule, 'id' | 'createdAt'>) => {
    const entry: TimeCapsule = {
      ...capsule,
      id: `note-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, capsules: [entry, ...prev.capsules] }));
    showToast('Sent to Sameer.');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#141413] selection:bg-[#5E1D2A]/15 selection:text-[#141413]">
      <Navbar />

      <main>
        <HeroSection milestones={state.milestones} />

        <StorySection chapters={state.chapters} />

        <GallerySection
          photos={state.photos}
          onSelectPhoto={(photo) => setSelectedPhoto(photo)}
        />

        <LettersSection
          letters={state.letters}
          onOpenLetter={handleOpenLetter}
        />

        <CreativeIdeasSection
          bucketList={state.bucketList}
          capsules={state.capsules}
          onAddCapsule={handleAddCapsule}
        />
      </main>

      <Footer />

      <LightboxModal
        photo={selectedPhoto}
        allPhotos={state.photos}
        onClose={() => setSelectedPhoto(null)}
        onNavigate={(next) => setSelectedPhoto(next)}
      />

      {/* Subtle Floating Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF9F7] text-[13px] font-medium shadow-[0_14px_40px_-10px_rgba(0,0,0,0.4)] animate-chapter-enter whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
