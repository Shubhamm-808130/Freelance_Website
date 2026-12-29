"use client";

import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { clientReviews, siteConfig } from "@/data/site";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  LiftCard,
} from "@/components/motion/MotionPrimitives";

export default function ClientReviews() {
  const [modalOpen, setModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  async function handleReviewSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    formData.append("access_key", siteConfig.web3formsAccessKey);
    formData.append("subject", `New Client Review (${rating}★) — ${siteConfig.name}`);
    formData.append("rating", `${rating} / 5 Stars`);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setFeedback(
          "Thank you! Your review has been submitted and will be published after verification."
        );
        form.reset();
        setRating(5);
      } else {
        setStatus("error");
        setFeedback("Could not submit review right now. Please try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again in a moment.");
    }
  }

  return (
    <section id="reviews" className="border-b border-[#E2E0D8] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#0F523A]">
              Client Reviews
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#141517] sm:text-4xl">
              What clients say about working with us.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#141517]">
              <span className="text-[#F59E0B]" aria-hidden="true">
                ★★★★★
              </span>
              <span>5.0 Average Rating</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setFeedback("");
                setModalOpen(true);
              }}
              className="rounded-full bg-[#141517] px-4 py-1.5 text-xs font-semibold text-[#F6F5F0] transition-colors hover:bg-[#0F523A]"
            >
              + Write a Review
            </button>
          </div>
        </Reveal>

        <StaggerGroup
          className={`mt-12 grid grid-cols-1 gap-7 ${
            clientReviews.length === 1
              ? "max-w-2xl"
              : clientReviews.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-3"
          }`}
        >
          {clientReviews.map((review, idx) => {
            const initials = review.name
              .split(" ")
              .filter(Boolean)
              .slice(0, 2)
              .map((w) => w[0]?.toUpperCase())
              .join("");

            const avatarBg =
              idx === 0
                ? "bg-[#0F523A]"
                : idx === 1
                ? "bg-[#141517]"
                : "bg-[#C8552E]";

            return (
              <StaggerItem key={review.id}>
                <LiftCard className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E0D8] bg-white p-7 transition-all hover:border-[#141517] hover:shadow-lg">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="text-sm tracking-wider text-[#F59E0B]"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {"★".repeat(review.rating)}
                        </div>
                        <span className="rounded-full bg-[#F6F5F0] px-2.5 py-1 font-mono text-xs text-[#5A5D64]">
                          {review.service}
                        </span>
                      </div>

                      <blockquote className="mt-5 text-sm leading-relaxed text-[#141517]">
                        &ldquo;{review.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-6 flex items-center gap-3.5 border-t border-[#E2E0D8] pt-5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold text-[#F6F5F0] ${avatarBg}`}
                      >
                        {initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#141517]">
                          {review.name}
                        </p>
                        <p className="text-xs text-[#5A5D64]">
                          {review.company} · {review.location}
                        </p>
                      </div>
                    </div>
                  </article>
                </LiftCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>

      {/* Write a Review Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            data-lenis-prevent
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Submit a Client Review"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-[#E2E0D8] bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E2E0D8] pb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#0F523A]">
                    Share Your Experience
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-[#141517]">
                    Write a Client Review
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close review form"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F6F5F0] text-lg text-[#141517] transition-colors hover:bg-[#141517] hover:text-[#F6F5F0]"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="review-name"
                      className="block text-xs font-semibold text-[#141517]"
                    >
                      Your Name
                    </label>
                    <input
                      id="review-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Rahul Sharma"
                      className="mt-1.5 w-full rounded-lg border border-[#D4D1C7] bg-[#F6F5F0]/50 px-3.5 py-2 text-sm text-[#141517] outline-none focus:border-[#0F523A] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="review-company"
                      className="block text-xs font-semibold text-[#141517]"
                    >
                      Business / Company
                    </label>
                    <input
                      id="review-company"
                      name="company"
                      type="text"
                      required
                      placeholder="Sharma Clinic, Varanasi"
                      className="mt-1.5 w-full rounded-lg border border-[#D4D1C7] bg-[#F6F5F0]/50 px-3.5 py-2 text-sm text-[#141517] outline-none focus:border-[#0F523A] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="review-service"
                      className="block text-xs font-semibold text-[#141517]"
                    >
                      Service Used
                    </label>
                    <select
                      id="review-service"
                      name="service"
                      className="mt-1.5 w-full rounded-lg border border-[#D4D1C7] bg-[#F6F5F0]/50 px-3.5 py-2 text-sm text-[#141517] outline-none focus:border-[#0F523A] focus:bg-white"
                    >
                      <option value="Website Development">
                        Website Development
                      </option>
                      <option value="Offline Desktop Software">
                        Offline Desktop Software
                      </option>
                      <option value="SEO, Meta Ads & Google Ads">
                        SEO, Meta Ads &amp; Google Ads
                      </option>
                      <option value="Full Package (Web + Ads)">
                        Full Package (Web + Ads)
                      </option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#141517]">
                      Rating
                    </span>
                    <div className="mt-1.5 flex items-center gap-1.5 py-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          aria-label={`Rate ${star} stars`}
                          className={`text-2xl leading-none transition-transform hover:scale-110 ${
                            star <= rating ? "text-[#F59E0B]" : "text-[#D4D1C7]"
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-text"
                    className="block text-xs font-semibold text-[#141517]"
                  >
                    Your Review
                  </label>
                  <textarea
                    id="review-text"
                    name="review"
                    rows={3}
                    required
                    placeholder="Share how our work helped your business..."
                    className="mt-1.5 w-full rounded-lg border border-[#D4D1C7] bg-[#F6F5F0]/50 px-3.5 py-2 text-sm text-[#141517] outline-none focus:border-[#0F523A] focus:bg-white"
                  />
                </div>

                {status !== "idle" && feedback && (
                  <p
                    className={`rounded-lg px-3.5 py-2.5 text-xs font-medium ${
                      status === "success"
                        ? "bg-[#0F523A]/10 text-[#0F523A]"
                        : "bg-[#C8552E]/10 text-[#C8552E]"
                    }`}
                  >
                    {feedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-full bg-[#0F523A] px-6 py-3.5 text-sm font-semibold text-[#F6F5F0] transition-colors hover:bg-[#0A3D2B] disabled:opacity-60"
                >
                  {status === "submitting" ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
