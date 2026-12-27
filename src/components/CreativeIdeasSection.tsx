import { FormEvent, useState } from 'react';
import { Check, Send } from 'lucide-react';
import { BucketItem, TimeCapsule } from '../types/keepsake';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

const RECIPIENT_EMAIL = 'sahusameer180@gmail.com';
// FormSubmit relays the message to the inbox above, so no email app is needed.
const SEND_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

type SendStatus = 'idle' | 'sent' | 'needs-activation' | 'error';

interface CreativeIdeasSectionProps {
  bucketList: BucketItem[];
  capsules: TimeCapsule[];
  onAddCapsule: (capsule: Omit<TimeCapsule, 'id' | 'createdAt'>) => void;
}


export function CreativeIdeasSection({
  bucketList,
  capsules,
  onAddCapsule,
}: CreativeIdeasSectionProps) {

  // Direct Email Note State
  const [noteMessage, setNoteMessage] = useState('');
  const [sendStatus, setSendStatus] = useState<SendStatus>('idle');


  // Destination picks (multiple choice)
  const [pickedIds, setPickedIds] = useState<string[]>([]);

  const togglePick = (id: string) => {
    setSendStatus('idle');
    setPickedIds((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  };

  // One email carries both the written note and the selected places,
  // sent straight from the page as plain text.
  const handleSendNote = (e: FormEvent) => {
    e.preventDefault();

    const sentPickIds = pickedIds;
    const picked = bucketList.filter((item) => sentPickIds.includes(item.id));
    const message = noteMessage.trim();
    if (!picked.length && !message) return;

    const subject = message ? 'A note from Kaveri' : 'Where I want to go with you';

    // Confirm instantly; the email itself goes out in the background.
    setNoteMessage('');
    setPickedIds([]);
    setSendStatus('sent');

    // If the background send fails, put everything back so nothing is lost.
    const restore = (status: SendStatus) => {
      setNoteMessage((current) => (current.trim() ? current : message));
      setPickedIds((current) => (current.length ? current : sentPickIds));
      setSendStatus(status);
    };

    fetch(SEND_ENDPOINT, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: subject,
        _template: 'box',
        _captcha: 'false',
        Note: message || '(no note written)',
        'Selected places': picked.length
          ? picked.map((item) => item.title).join(', ')
          : '(none selected)',
        From: 'Kaveri',
      }),
    })
      .then(async (response) => {
        const result = (await response.json().catch(() => null)) as {
          success?: string | boolean;
          message?: string;
        } | null;
        if (result && /activat/i.test(result.message ?? '')) {
          // First use only: the inbox owner must click the activation link once.
          restore('needs-activation');
          return;
        }
        if (!response.ok || !result || String(result.success) !== 'true') {
          restore('error');
          return;
        }
        if (message) {
          onAddCapsule({
            title: subject,
            unlockDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            author: 'Kaveri',
            message,
          });
        }
      })
      .catch(() => restore('error'));
  };

  return (
    <>
      {/* Shared Future Bucket List & Send a Note to Sameer */}
      <section id="future" className="py-24 md:py-32 px-6 md:px-10 bg-[#F2F0EC]/60 border-t border-[#141413]/7">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Places We Dream Of */}
          <div className="lg:col-span-7">
            <ScrollReveal>
              <p className="text-[13px] text-[#69655E] mb-3">
                Our Future List
                <span className="mx-2 text-[#141413]/25" aria-hidden="true">·</span>
                Travels
              </p>
              <h2 className="font-editorial text-[clamp(2.25rem,3.8vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-[#141413] text-balance">
                Little dreams to cross off together.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#69655E] max-w-[46ch]">
                Places we have promised each other &mdash; no dates yet, only the
                certainty that we will see them side by side.
              </p>
            </ScrollReveal>

            <p className="mt-10 text-[13px] text-[#69655E]">
              Choose as many as you like. Your picks and your note are sent to Sameer together, in one message.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {bucketList.map((item, idx) => {
                const picked = pickedIds.includes(item.id);
                const featured = idx === 0;
                return (
                  <ScrollReveal
                    key={item.id}
                    delayMs={(idx % 2) * 110}
                    className={featured ? 'sm:col-span-2' : ''}
                  >
                    <button
                      type="button"
                      aria-pressed={picked}
                      onClick={() => togglePick(item.id)}
                      className={`dream-card group relative block w-full text-left rounded-[20px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E1D2A] ${
                        featured ? 'aspect-[16/10] sm:aspect-[16/8]' : 'aspect-[4/3]'
                      } ${picked ? 'is-picked' : ''}`}
                    >
                      <span className="absolute inset-0 block">
                        <ResilientImage
                          src={item.imageUrl ?? ''}
                          objectPosition={item.imagePosition}
                          alt={item.title}
                          title={item.title}
                          className="w-full h-full"
                          imgClassName="dream-card-img"
                        />
                      </span>
                      <span
                        className="absolute inset-0 bg-gradient-to-t from-[#0A0A09]/80 via-[#0A0A09]/15 to-[#0A0A09]/10"
                        aria-hidden="true"
                      />

                      {/* Select indicator */}
                      <span
                        className={`absolute top-4 right-4 inline-flex items-center gap-1.5 pl-3 pr-3.5 py-1.5 rounded-full text-[12px] font-medium backdrop-blur-md transition-colors duration-500 ${
                          picked
                            ? 'bg-[#FAF9F7] text-[#5E1D2A]'
                            : 'bg-[#0A0A09]/35 text-[#FAF9F7] border border-[#FAF9F7]/40'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                            picked ? 'bg-[#5E1D2A] border-[#5E1D2A] text-[#FAF9F7]' : 'border-[#FAF9F7]/70'
                          }`}
                        >
                          {picked && <Check className="w-2.5 h-2.5" strokeWidth={2.6} />}
                        </span>
                        {picked ? 'Selected' : 'Select'}
                      </span>

                      <span className="absolute left-5 right-5 bottom-5 sm:left-6 sm:bottom-6 text-[#FAF9F7]">
                        <span className="block text-[11px] tabular-nums tracking-[0.2em] text-[#FAF9F7]/75">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`mt-1 block font-editorial leading-[1.02] tracking-[-0.015em] ${
                            featured ? 'text-[clamp(2.25rem,4.4vw,3.5rem)]' : 'text-[clamp(1.75rem,2.6vw,2.25rem)]'
                          }`}
                        >
                          {item.title}
                        </span>
                        {item.note && (
                          <span className="mt-1.5 block font-editorial italic text-[17px] leading-[1.3] text-[#FAF9F7]/85">
                            {item.note}
                          </span>
                        )}
                      </span>
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-[#141413]/12">
              <p className="font-editorial italic text-[20px] leading-[1.3] text-[#5E1D2A]">
                {pickedIds.length === 0
                  ? 'Nothing chosen yet.'
                  : `${pickedIds.length} of ${bucketList.length} chosen — they will go with your note.`}
              </p>
            </div>

            <p className="mt-8 text-[11px] leading-[1.6] text-[#8A857C]">
              Photographs via Wikimedia Commons: Mussoorie by आर्या जोशी (CC BY-SA 4.0), Bali by
              Vyacheslav Argenberg (CC BY 4.0); others CC0.
            </p>
          </div>

          {/* Right Column: Send a Note Directly to Sameer's Email */}
          <div id="notes" className="lg:col-span-5 scroll-mt-24">
            <ScrollReveal delayMs={80}>
              <div className="bg-[#FAF9F7] rounded-[24px] p-7 sm:p-9 border border-[#141413]/8">
                <p className="text-[13px] text-[#69655E] mb-2">Your Note &amp; Your Picks</p>
                <h3 className="font-editorial text-[30px] leading-[1.12] text-[#141413]">
                  Send your note and your picks to Sameer.
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-[#69655E]">
                  One message carries both: the places you selected and the note you write here. It is sent straight to his inbox.
                </p>

                <form onSubmit={handleSendNote} className="mt-6 space-y-3.5">
                  <label className="block">
                    <span className="block text-[12px] font-medium text-[#69655E] mb-1.5">Your note</span>
                    <textarea
                      rows={5}
                      value={noteMessage}
                      onChange={(e) => setNoteMessage(e.target.value)}
                      placeholder="Write anything on your mind, Kaveri..."
                      maxLength={1000}
                      className="w-full px-3.5 py-2.5 text-[14px] leading-[1.65] bg-[#F2F0EC]/70 border border-[#141413]/10 rounded-xl text-[#141413] placeholder:text-[#8A857C] focus:outline-none focus:bg-white focus:border-[#5E1D2A] resize-y transition-colors"
                    />
                  </label>

                  <div className="rounded-xl bg-[#F2F0EC]/70 border border-[#141413]/10 px-3.5 py-3">
                    <p className="text-[12px] font-medium text-[#69655E] mb-1.5">Your picks</p>
                    {pickedIds.length === 0 ? (
                      <p className="text-[13px] text-[#8A857C]">
                        No places selected yet &mdash; choose from the cards.
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {bucketList
                          .filter((item) => pickedIds.includes(item.id))
                          .map((item) => (
                            <span
                              key={item.id}
                              className="px-3 py-1 rounded-full bg-[#5E1D2A] text-[#FAF9F7] text-[12px] font-medium"
                            >
                              {item.title}
                            </span>
                          ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={pickedIds.length === 0 && !noteMessage.trim()}
                    className="disabled:opacity-35 disabled:cursor-not-allowed w-full inline-flex items-center justify-center gap-2 py-3 text-[13px] font-medium text-[#FAF9F7] bg-[#141413] rounded-full hover:bg-[#5E1D2A] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" strokeWidth={1.7} />
                    Submit to Sameer
                  </button>
                </form>

                {sendStatus === 'sent' && (
                  <div
                    role="status"
                    className="mt-5 p-4 rounded-xl bg-[#F2F0EC]/80 border border-[#141413]/8 text-[13px] text-[#141413] flex items-center gap-2 animate-chapter-enter"
                  >
                    <Check className="w-4 h-4 text-[#5E1D2A]" strokeWidth={1.8} />
                    Sent to Sameer. Your note and picks are on their way.
                  </div>
                )}

                {sendStatus === 'needs-activation' && (
                  <div
                    role="alert"
                    className="mt-5 p-4 rounded-xl bg-[#F2F0EC]/80 border border-[#141413]/12 text-[13px] leading-[1.6] text-[#141413] animate-chapter-enter"
                  >
                    One-time setup: an &ldquo;Activate Form&rdquo; email was just sent to Sameer&rsquo;s
                    inbox. Once he clicks the link in it, press Submit again &mdash; your note and
                    picks are still here.
                  </div>
                )}

                {sendStatus === 'error' && (
                  <div
                    role="alert"
                    className="mt-5 p-4 rounded-xl bg-[#5E1D2A]/8 border border-[#5E1D2A]/25 text-[13px] text-[#5E1D2A] animate-chapter-enter"
                  >
                    It could not be sent just now. Your note and picks are still here &mdash; please
                    check the connection and try again.
                  </div>
                )}

                {capsules.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-[#141413]/10 space-y-4">
                    <p className="text-[12px] text-[#8A857C]">Recent notes from Kaveri</p>
                    {capsules.slice(0, 3).map((cap) => (
                      <div key={cap.id}>
                        <div className="flex items-baseline justify-between gap-3">
                          <h4 className="font-editorial text-[19px] leading-snug text-[#141413]">
                            {cap.title}
                          </h4>
                          <span className="text-[11px] text-[#69655E] tabular-nums shrink-0">
                            {cap.unlockDate}
                          </span>
                        </div>
                        <p className="mt-1 text-[13px] leading-[1.6] text-[#69655E] line-clamp-3">
                          {cap.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
