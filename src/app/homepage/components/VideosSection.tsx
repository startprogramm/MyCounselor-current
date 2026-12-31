'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { YOUTUBE_CHANNEL_URL, type YouTubeVideo } from '@/lib/youtube';

interface VideosSectionProps {
  videos: YouTubeVideo[];
  className?: string;
}

// Fixed locale and time zone so server and client render the same text.
const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

const VideosSection = ({ videos, className = '' }: VideosSectionProps) => {
  const [sectionRef, isVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.1 });
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section id="videos" ref={sectionRef} className={`bg-[var(--lt-paper)] py-24 ${className}`}>
      <div
        className={`lt-reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${isVisible ? 'lt-visible' : ''}`}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="lt-mono text-[12px] text-[var(--lt-blue)]">From our channel</p>
            <h2 className="mt-4 text-4xl">Watch and Learn</h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--lt-ink-soft)]">
              Application guides, student interviews, and practical tips from the MyCounselor
              YouTube channel.
            </p>
          </div>
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="lt-btn lt-btn-outline lt-focus w-fit shrink-0"
          >
            Visit our YouTube channel
          </a>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <article key={video.id} className="lt-card overflow-hidden">
              <div className="relative aspect-video bg-[var(--lt-ink)]">
                {playingId === video.id ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                    title={video.title}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingId(video.id)}
                    aria-label={`Play video: ${video.title}`}
                    className="lt-focus group absolute inset-0 h-full w-full"
                  >
                    <AppImage
                      src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                      alt=""
                      fill
                      loading="lazy"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/25">
                      <span className="lt-dot lt-dot-blue h-14 w-14 shadow-lg">
                        <Icon name="PlayIcon" size={26} variant="solid" />
                      </span>
                    </span>
                  </button>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-lg leading-snug">{video.title}</h3>
                <p className="mt-3 text-sm text-[var(--lt-ink-soft)]">
                  {dateFormatter.format(new Date(video.publishedAt))}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideosSection;
