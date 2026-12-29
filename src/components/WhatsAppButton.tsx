"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getWhatsAppUrl } from "@/data/site";

export default function WhatsAppButton() {
  const [showTop, setShowTop] = useState(false);
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const bubbleTimer = window.setTimeout(() => {
      setShowBubble(true);
    }, 4000);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(bubbleTimer);
    };
  }, []);

  const whatsappUrl = getWhatsAppUrl();

  return (
    <div className="fixed right-6 bottom-5 z-50 flex flex-col items-end gap-3">
      {/* Dismissible Speech Bubble above WhatsApp */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="relative mb-1 mr-1 max-w-[240px]"
          >
            <button
              type="button"
              onClick={() => setShowBubble(false)}
              aria-label="Dismiss chat prompt"
              className="absolute -top-2 -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#141517] text-xs font-bold text-[#F6F5F0] shadow transition-colors hover:bg-[#0F523A]"
            >
              ×
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-[#E2E0D8] bg-white px-4 py-3 text-xs leading-relaxed font-medium text-[#141517] shadow-lg transition-colors hover:border-[#0F523A]"
            >
              Hey there! 👋 Need help with your project? Let&apos;s chat!
            </a>

            {/* Speech bubble pointer tail */}
            <div
              aria-hidden="true"
              className="absolute right-5 -bottom-1.5 h-3 w-3 rotate-45 border-r border-b border-[#E2E0D8] bg-white"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Sonar Button + Bare Chevron Back-to-Top stacked & centered */}
      <div className="flex flex-col items-center gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#F6F5F0] shadow-xl transition-transform duration-300 hover:scale-110"
        >
          {/* Sonar radiation rings */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/55 animate-[sonar_2.2s_cubic-bezier(0,0,0.2,1)_infinite]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/40 animate-[sonar_2.2s_cubic-bezier(0,0,0.2,1)_0.7s_infinite]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/25 animate-[sonar_2.2s_cubic-bezier(0,0,0.2,1)_1.4s_infinite]"
          />

          {/* Official WhatsApp SVG Mark */}
          <svg
            viewBox="0 0 32 32"
            className="relative z-10 h-7 w-7 fill-current"
            aria-hidden="true"
          >
            <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.256.592 4.464 1.716 6.408L3.1 28.8l6.544-1.716a12.74 12.74 0 0 0 6.36 1.692h.004c7.064 0 12.796-5.732 12.796-12.796 0-3.42-1.332-6.636-3.752-9.052A12.716 12.716 0 0 0 16.004 3.2Zm0 23.424h-.004a10.61 10.61 0 0 1-5.408-1.48l-.388-.232-3.884 1.02 1.036-3.788-.252-.4A10.585 10.585 0 0 1 5.388 16c0-5.856 4.764-10.62 10.62-10.62 2.836 0 5.5 1.104 7.504 3.112a10.545 10.545 0 0 1 3.108 7.508c0 5.856-4.764 10.624-10.616 10.624Zm5.824-7.956c-.32-.16-1.892-.932-2.184-1.04-.292-.108-.504-.16-.716.16-.212.32-.824 1.04-1.012 1.252-.184.212-.372.24-.692.08-.32-.16-1.352-.5-2.576-1.592-.952-.848-1.596-1.896-1.784-2.216-.184-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.184.212-.32.32-.532.108-.212.052-.4-.028-.56-.08-.16-.716-1.728-.984-2.368-.26-.62-.524-.536-.716-.544h-.612c-.212 0-.56.08-.852.4-.292.32-1.116 1.092-1.116 2.66 0 1.568 1.144 3.084 1.304 3.296.16.212 2.252 3.44 5.456 4.824.764.328 1.36.524 1.824.672.764.244 1.46.208 2.012.128.612-.092 1.892-.772 2.16-1.52.268-.744.268-1.384.188-1.52-.08-.132-.292-.212-.612-.372Z" />
          </svg>
        </a>

        {/* Bare chevron ^ (no circle) below WhatsApp */}
        <AnimatePresence>
          {showTop && (
            <motion.a
              href="#"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
              aria-label="Scroll to top"
              title="Back to top"
              className="p-1 text-[#141517] transition-all hover:-translate-y-0.5 hover:text-[#0F523A]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8"
                aria-hidden="true"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
