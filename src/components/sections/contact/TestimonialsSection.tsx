'use client'

import { motion } from 'framer-motion'
import { Heart, MessageCircle, Repeat2, Share } from 'lucide-react'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface Testimonial {
  name: string
  handle: string
  avatar: string
  role: string
  review: string
  verified: boolean
  likes: string
  retweets: string
  date: string
}

const testimonialsData: Testimonial[] = [
  {
    name: "Sarah Jenkins",
    handle: "@sarah_j_growth",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    role: "CEO at GrowthScale (USA)",
    review: "ELEVEN built TryCrush AI for our startup and the UI is absolutely next level! 🚀 Speed and animations are incredibly fluid. He combines premium design with robust AI integration seamlessly. Highly recommended! 🔥",
    verified: true,
    likes: "148",
    retweets: "24",
    date: "Jun 24, 2026"
  },
  {
    name: "Aarav Sharma",
    handle: "@aarav_builds",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    role: "Founder of DigitalSitare (India)",
    review: "Worked with @eleven_dev on our agency platform re-launch. Loading speed dropped to under 900ms and inbound leads shot up by almost 45%. Outstanding full-stack execution and responsive design! 💎💻",
    verified: true,
    likes: "92",
    retweets: "15",
    date: "Jun 19, 2026"
  },
  {
    name: "Elena Rostova",
    handle: "@elena_devops",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
    role: "Tech Lead at AlmostZero (UK)",
    review: "Flawless integration of our multi-tier subscription system and Stripe payment gateway. ELEVEN's architecture choices and speed of delivery saved us months of coding. A true SaaS partner! 📦💳",
    verified: true,
    likes: "116",
    retweets: "18",
    date: "Jun 15, 2026"
  },
  {
    name: "Vikram Malhotra",
    handle: "@vikram_tech",
    avatar: "https://images.unsplash.com/photo-1620122303020-43ec4b6cf7f8?auto=format&fit=crop&w=120&q=80",
    role: "CTO at Payzo (India)",
    review: "Fast, communicative, and exceptionally skilled. The custom admin dashboard and real-time socket updates ELEVEN implemented work flawlessly across all devices. We're already planning our next build together! 📈🚀",
    verified: true,
    likes: "87",
    retweets: "11",
    date: "Jun 12, 2026"
  }
]

export default function TestimonialsSection() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.8,
        ease: smoothEase,
      }}
      viewport={{ once: false, amount: 0.2 }}
      className="rounded-[28px] md:rounded-[34px] border border-white/10 bg-white/5 backdrop-blur-xl p-5 md:p-8 h-full flex flex-col"
    >
      {/* HEADER */}
      <div className="mb-6">
        <h3 className="text-xl md:text-2xl font-semibold mb-1">
          Client Testimonials
        </h3>

        <p className="text-xs md:text-sm text-white/40">
          What founders & tech leads say about my work
        </p>
      </div>

      {/* FEED GRID */}
      <div className="flex-1 overflow-y-auto max-h-[520px] pr-2 space-y-4 custom-scrollbar">
        {testimonialsData.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="rounded-2xl border border-white/10 bg-black/20 p-4 hover:border-white/20 transition-all duration-300"
          >
            {/* TWEET HEADER */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-[13px] font-bold text-white leading-none">
                      {item.name}
                    </span>
                    {item.verified && (
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-sky-500">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                      </svg>
                    )}
                  </div>
                  <div className="text-[11px] text-white/35 leading-tight mt-0.5">
                    {item.handle} • {item.role}
                  </div>
                </div>
              </div>

              {/* TWITTER LOGO */}
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white/25">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </div>

            {/* TWEET BODY */}
            <p className="text-[12.5px] text-white/80 leading-relaxed font-sans whitespace-pre-line mb-3">
              {item.review}
            </p>

            {/* TWEET FOOTER METRICS */}
            <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] text-white/35">
              <span>{item.date}</span>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 hover:text-sky-400 cursor-pointer transition">
                  <MessageCircle size={12} />
                  <span>3</span>
                </div>
                <div className="flex items-center gap-1 hover:text-green-400 cursor-pointer transition">
                  <Repeat2 size={12} />
                  <span>{item.retweets}</span>
                </div>
                <div className="flex items-center gap-1 hover:text-pink-500 cursor-pointer transition">
                  <Heart size={12} className="fill-current" />
                  <span>{item.likes}</span>
                </div>
                <div className="flex items-center gap-1 hover:text-sky-400 cursor-pointer transition">
                  <Share size={12} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
