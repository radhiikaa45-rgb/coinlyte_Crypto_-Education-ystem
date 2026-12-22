import { ExternalLink, Play } from 'lucide-react';
import { YOUTUBE_VIDEOS, type VideoItem } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import { ProceduralCryptoVisual } from './ui/MediaThumb';
import { Reveal } from './ui/MotionPrimitives';

interface VideosSectionProps {
  onPlaceholderLink: (label: string, configPath: string, currentValue: string) => void;
}

export function VideosSection({ onPlaceholderLink }: VideosSectionProps) {
  const handleChannelClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (SITE_CONFIG.isYoutubePlaceholder) {
      e.preventDefault();
      onPlaceholderLink(
        'YouTube Channel Link',
        'src/data/siteConfig.ts → youtubeChannelUrl',
        SITE_CONFIG.youtubeChannelUrl
      );
    }
  };

  const handleVideoClick = (e: React.MouseEvent<HTMLAnchorElement>, video: VideoItem) => {
    if (video.isPlaceholderUrl) {
      e.preventDefault();
      onPlaceholderLink(
        video.title,
        'src/data/content.ts → YOUTUBE_VIDEOS',
        video.youtubeUrl
      );
    }
  };

  return (
    <section
      id="videos"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#05070E] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-blue-300">
              YouTube Video Gallery
            </p>
            <h2
              className="mt-3 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Visual lessons explained in plain English.
            </h2>
          </div>

          <a
            href={SITE_CONFIG.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleChannelClick}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-xl border border-white/[0.18] bg-[#0B1020] px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-blue-400/60 hover:text-white md:self-auto"
          >
            Visit Channel ({SITE_CONFIG.youtubeHandleDisplay})
            <ExternalLink className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {YOUTUBE_VIDEOS.map((video, idx) => (
            <Reveal key={video.id} delay={idx * 0.05}>
              <article className="glass-surface-interactive group flex h-full flex-col overflow-hidden rounded-2xl">
                {/* 16:9 YouTube Thumbnail with procedural 3D-inspired art */}
                <a
                  href={video.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleVideoClick(e, video)}
                  aria-label={`Watch ${video.title} on YouTube`}
                  className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]"
                >
                  <ProceduralCryptoVisual
                    visualKey={video.visualKey}
                    variant="video"
                    className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {/* Contrast scrim + crisp play button */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070E]/75 via-[#05070E]/15 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#05070E]/75 text-white shadow-xl transition-transform duration-200 group-hover:scale-110 group-hover:border-blue-400/70 group-hover:bg-blue-600/90">
                      <Play className="h-5 w-5 translate-x-[1px] fill-current" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 rounded bg-[#05070E]/88 px-2 py-0.5 font-mono text-[11px] tabular-nums text-slate-100">
                    {video.duration}
                  </span>
                </a>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-slate-400">
                    <span>{video.seriesLabel}</span>
                    <span className="mx-2 text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-blue-300">{video.topic}</span>
                  </p>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-white">
                    {video.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {video.summary}
                  </p>

                  <div className="mt-auto pt-5">
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleVideoClick(e, video)}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-400/50 hover:bg-blue-500/12"
                    >
                      Watch on YouTube
                      <ExternalLink className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Video entries use editable placeholders — paste your real YouTube URLs inside{' '}
          <span className="font-mono text-slate-300">src/data/content.ts</span> and set{' '}
          <span className="font-mono text-slate-300">isPlaceholderUrl: false</span>.
        </p>
      </div>
    </section>
  );
}
