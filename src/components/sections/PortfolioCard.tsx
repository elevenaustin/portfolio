'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

type Props = {
  title: string
  description: string
  index: number
  id?: string
  image?: string
  live_url?: string
}

function ProjectPreview({ url, title }: { url: string; title: string }) {
  const [loading, setLoading] = useState(true)
  const [isInViewport, setIsInViewport] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInViewport(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 }
    )
    
    if (containerRef.current) {
      observer.observe(containerRef.current)
    }
    
    return () => observer.disconnect()
  }, [])

  // Construct full page screenshot with 2 seconds load delay for premium fidelity
  const screenshotUrl = `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&embed=screenshot.url&screenshot.fullPage=true&screenshot.waitFor=2000`

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-white/[0.03] select-none"
    >
      {/* Styles for dynamic scrolling mock-interaction preview */}
      <style>{`
        @keyframes scrollScreenshot {
          0% { transform: translateY(0); }
          10% { transform: translateY(0); }
          40% { transform: translateY(-75%); }
          55% { transform: translateY(-75%); }
          75% { transform: translateY(-30%); }
          85% { transform: translateY(-30%); }
          95% { transform: translateY(0); }
          100% { transform: translateY(0); }
        }
        @keyframes cursorMove {
          0% { top: 75%; left: 30%; transform: scale(1); }
          10% { top: 12%; left: 82%; transform: scale(0.8); }
          13% { top: 12%; left: 82%; transform: scale(1); }
          35% { top: 45%; left: 50%; transform: scale(1); }
          50% { top: 62%; left: 45%; transform: scale(0.8); }
          53% { top: 62%; left: 45%; transform: scale(1); }
          70% { top: 35%; left: 25%; transform: scale(1); }
          80% { top: 22%; left: 18%; transform: scale(0.8); }
          83% { top: 22%; left: 18%; transform: scale(1); }
          95% { top: 75%; left: 30%; transform: scale(1); }
          100% { top: 75%; left: 30%; transform: scale(1); }
        }
        @keyframes rippleEffect {
          0%, 9.5% { transform: scale(0); opacity: 0; top: 12%; left: 82%; }
          10% { transform: scale(0.2); opacity: 0.8; top: 12%; left: 82%; }
          13% { transform: scale(1); opacity: 0; top: 12%; left: 82%; }
          14%, 49.5% { transform: scale(0); opacity: 0; top: 62%; left: 45%; }
          50% { transform: scale(0.2); opacity: 0.8; top: 62%; left: 45%; }
          53% { transform: scale(1); opacity: 0; top: 62%; left: 45%; }
          54%, 79.5% { transform: scale(0); opacity: 0; top: 22%; left: 18%; }
          80% { transform: scale(0.2); opacity: 0.8; top: 22%; left: 18%; }
          83% { transform: scale(1); opacity: 0; top: 22%; left: 18%; }
          84%, 100% { transform: scale(0); opacity: 0; top: 75%; left: 30%; }
        }
        .scroll-image-anim {
          animation: scrollScreenshot 18s ease-in-out infinite;
        }
        .mock-cursor-anim {
          animation: cursorMove 18s ease-in-out infinite;
        }
        .mock-ripple-anim {
          animation: rippleEffect 18s ease-in-out infinite;
        }
        .group:hover .scroll-image-anim,
        .group:hover .mock-cursor-anim,
        .group:hover .mock-ripple-anim {
          animation-play-state: paused;
        }
      `}</style>

      {/* SKELETON LOADER */}
      {loading && (
        <div className="absolute inset-0 z-20 bg-[#151515] animate-pulse flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-white/60 animate-spin" />
          <span className="text-[10px] text-white/40 tracking-wider">LOADING PREVIEW</span>
        </div>
      )}

      {isInViewport && (
        <>
          {/* MOCK CURSOR */}
          <div 
            className="mock-cursor-anim absolute z-30 pointer-events-none w-5 h-5"
            style={{ top: '75%', left: '30%', transformOrigin: 'top left' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
            </svg>
          </div>

          {/* CLICK RIPPLE */}
          <div 
            className="mock-ripple-anim absolute z-20 pointer-events-none w-10 h-10 -ml-5 -mt-5 rounded-full border border-white bg-white/20"
            style={{ top: '75%', left: '30%', transform: 'scale(0)', opacity: 0 }}
          />

          {/* FULL SCREENSHOT IMAGE PREVIEW */}
          <img
            src={screenshotUrl}
            alt={title}
            loading="lazy"
            onLoad={() => setLoading(false)}
            className="scroll-image-anim w-full h-auto absolute top-0 left-0 object-cover origin-top"
          />
        </>
      )}
    </div>
  )
}

export default function PortfolioCard({
  title,
  description,
  index,
  id,
  image,
  live_url,
}: Props) {
  const router = useRouter()

  const handleCardClick = () => {
    if (live_url) {
      window.open(live_url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -50 : 50,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      transition={{
        duration: 0.75,
        delay: index * 0.06,
      }}
      whileHover={{ y: -4 }}
      onClick={handleCardClick}
      className="group relative rounded-[26px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl flex flex-col min-h-[300px] cursor-pointer hover:border-white/25 transition-all duration-300"
    >
      {/* SCREENSHOT/LIVE PREVIEW */}
      <div className="w-full h-40 rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] mb-3 relative">
        {live_url ? (
          <ProjectPreview url={live_url} title={title} />
        ) : image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        ) : (
          <div className="w-full h-full bg-white/[0.03]" />
        )}
      </div>

      <h3 className="text-[17px] font-semibold mb-2 leading-tight">
        {title}
      </h3>

      <p className="text-[13px] text-white/75 leading-relaxed line-clamp-2 min-h-[38px]">
        {description}
      </p>

      <div className="mt-auto pt-4 flex items-center justify-between">
        {live_url ? (
          <a
            href={live_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 text-[13px] text-white/85 hover:text-white transition-all"
          >
            Live Demo
            <ArrowUpRight size={14} />
          </a>
        ) : (
          <div className="text-[13px] text-white/35">
            No Link
          </div>
        )}

        {id && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              router.push(`/portfolio/${id}`)
            }}
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center gap-2 text-[13px]"
          >
            Details
            <ArrowRight size={13} />
          </button>
        )}
      </div>
    </motion.div>
  )
}