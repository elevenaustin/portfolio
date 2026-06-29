'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import usePortfolio from '@/hooks/usePortfolio'
import PortfolioCard from './PortfolioCard'

const smoothEase: [number, number, number, number] = [
  0.22,
  1,
  0.36,
  1,
]

function ServiceGraphic({ title }: { title: string }) {
  const normTitle = title.toLowerCase()
  const wrapperStyle = "w-full h-full flex flex-col items-center justify-center bg-black/40 border border-white/5 relative overflow-hidden rounded-2xl group-hover:bg-black/60 transition duration-300"

  return (
    <div className={wrapperStyle}>
      <style>{`
        @keyframes growBarAnim {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1.0); }
        }
        @keyframes rocketLaunchAnim {
          0%, 100% { transform: translateY(4px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes speedoAnim {
          0%, 100% { transform: rotate(-70deg); }
          50% { transform: rotate(70deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.3; transform: scale(0.95); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
      `}</style>

      {/* AI SaaS Development */}
      {normTitle.includes('ai saas') && (
        <svg viewBox="0 0 100 100" className="w-16 h-16 text-indigo-400">
          <circle cx="50" cy="50" r="10" className="fill-indigo-500/20 stroke-indigo-400 stroke-2" style={{ animation: 'pulseGlow 2s infinite' }} />
          <circle cx="20" cy="30" r="6" className="fill-indigo-500/20 stroke-indigo-400 stroke-2 animate-ping" />
          <circle cx="20" cy="30" r="6" className="fill-indigo-500/20 stroke-indigo-400 stroke-2" />
          <circle cx="80" cy="30" r="6" className="fill-indigo-500/20 stroke-indigo-400 stroke-2" />
          <circle cx="30" cy="75" r="6" className="fill-indigo-500/20 stroke-indigo-400 stroke-2" />
          <circle cx="70" cy="75" r="6" className="fill-indigo-500/20 stroke-indigo-400 stroke-2" />
          
          <line x1="50" y1="50" x2="20" y2="30" className="stroke-indigo-400/40 stroke-2" />
          <line x1="50" y1="50" x2="80" y2="30" className="stroke-indigo-400/40 stroke-2" />
          <line x1="50" y1="50" x2="30" y2="75" className="stroke-indigo-400/40 stroke-2" />
          <line x1="50" y1="50" x2="70" y2="75" className="stroke-indigo-400/40 stroke-2" />
        </svg>
      )}

      {/* Full-Stack Web Development */}
      {normTitle.includes('full-stack') && (
        <div className="flex flex-col items-center gap-2">
          <svg viewBox="0 0 100 100" className="w-14 h-14 text-emerald-400">
            <rect x="10" y="20" width="80" height="60" rx="6" className="fill-none stroke-emerald-400/60 stroke-2" />
            <line x1="10" y1="35" x2="90" y2="35" className="stroke-emerald-400/40 stroke-2" />
            <path d="M25 48 l-6 6 l6 6" className="fill-none stroke-emerald-400 stroke-2" />
            <path d="M45 48 l6 6 l-6 6" className="fill-none stroke-emerald-400 stroke-2" />
            <line x1="38" y1="46" x2="32" y2="64" className="stroke-emerald-400 stroke-2" />
          </svg>
          <div className="w-16 bg-emerald-950 rounded-full h-1 overflow-hidden">
            <div className="bg-emerald-400 h-full w-full rounded-full origin-left" style={{ animation: 'growBarAnim 2.5s ease-in-out infinite' }} />
          </div>
        </div>
      )}

      {/* Startup Websites */}
      {normTitle.includes('startup') && (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-rose-400" style={{ animation: 'rocketLaunchAnim 2s ease-in-out infinite' }}>
          <path d="M50 15 c5 15 15 25 15 45 c0 5 -5 10 -15 10 c-10 0 -15 -5 -15 -10 c0 -20 10 -30 15 -45 Z" className="fill-rose-500/20 stroke-rose-400 stroke-2" />
          <path d="M35 55 c-5 5 -10 15 -10 20 l10 -5 l0 -15 Z" className="fill-rose-500/40 stroke-rose-400 stroke-2" />
          <path d="M65 55 c5 5 10 15 10 20 l-10 -5 l0 -15 Z" className="fill-rose-500/40 stroke-rose-400 stroke-2" />
          <path d="M50 70 c-3 8 -6 16 -3 20 c3 -4 6 -12 3 -20 Z" className="fill-orange-400 stroke-orange-400" />
        </svg>
      )}

      {/* Business Websites */}
      {normTitle.includes('business') && (
        <div className="flex gap-1.5 items-end h-16 w-24 border-b border-l border-white/20 p-1.5">
          {[0.4, 0.7, 0.5, 0.9, 0.6].map((val, idx) => (
            <div
              key={idx}
              className="flex-1 bg-sky-400/80 rounded-t-sm origin-bottom"
              style={{
                height: `${val * 100}%`,
                animation: `growBarAnim 1.8s ease-in-out infinite ${idx * 0.12}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Landing Pages */}
      {normTitle.includes('landing') && (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-amber-400">
          <rect x="15" y="20" width="70" height="60" rx="4" className="fill-none stroke-amber-400/60 stroke-2" />
          <rect x="25" y="32" width="50" height="12" rx="2" className="fill-amber-500/20 stroke-amber-400 stroke-2" style={{ animation: 'pulseGlow 2.5s infinite' }} />
          <circle cx="50" cy="62" r="4" className="fill-amber-400 animate-ping" />
          <circle cx="50" cy="62" r="4" className="fill-amber-400" />
        </svg>
      )}

      {/* Admin Dashboards */}
      {normTitle.includes('dashboard') && (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-violet-400">
          <circle cx="50" cy="50" r="32" className="fill-none stroke-violet-400/40 stroke-2" />
          <path d="M50 50 L50 22" className="stroke-violet-400 stroke-[3] stroke-linecap-round origin-bottom animate-spin" style={{ animationDuration: '6s', transformOrigin: '50% 50%' }} />
          <path d="M50 50 L72 50" className="stroke-violet-400 stroke-2 stroke-linecap-round origin-left animate-spin" style={{ animationDuration: '18s', transformOrigin: '50% 50%' }} />
          <circle cx="50" cy="50" r="3" className="fill-white" />
        </svg>
      )}

      {/* Authentication Systems */}
      {(normTitle.includes('auth') || normTitle.includes('authentication')) && (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-red-400">
          <rect x="25" y="45" width="50" height="32" rx="4" className="fill-red-500/20 stroke-red-400 stroke-2" />
          <path d="M35 45 C35 30 65 30 65 45" className="fill-none stroke-red-400 stroke-2" style={{ animation: 'growBarAnim 3s ease-in-out infinite', transformOrigin: '50% 45%' }} />
          <circle cx="50" cy="60" r="3" className="fill-red-400" />
        </svg>
      )}

      {/* Subscription Platforms */}
      {normTitle.includes('subscription') && (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-teal-400">
          <rect x="15" y="30" width="70" height="40" rx="4" className="fill-teal-500/20 stroke-teal-400 stroke-2" />
          <line x1="15" y1="42" x2="85" y2="42" className="stroke-teal-400/60 stroke-2" />
          <rect x="25" y="52" width="20" height="8" rx="1" className="fill-teal-400" />
          <circle cx="70" cy="52" r="3" className="fill-teal-400 animate-ping" />
        </svg>
      )}

      {/* Payment Gateway Integration */}
      {normTitle.includes('payment') && (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-yellow-400">
          <circle cx="50" cy="50" r="28" className="fill-none stroke-yellow-400/40 stroke-2" />
          <path d="M38 50 L46 58 L62 40" className="fill-none stroke-yellow-400 stroke-2 stroke-linecap-round animate-pulse" />
          <circle cx="20" cy="20" r="3.5" className="fill-yellow-400/60 animate-bounce" style={{ animationDelay: '0.2s' }} />
          <circle cx="80" cy="25" r="3.5" className="fill-yellow-400/60 animate-bounce" style={{ animationDelay: '0.6s' }} />
        </svg>
      )}

      {/* API Integration */}
      {normTitle.includes('api') && (
        <div className="flex items-center gap-3 text-orange-400">
          <svg viewBox="0 0 100 100" className="w-8 h-8">
            <rect x="10" y="20" width="80" height="60" rx="3" className="fill-orange-500/20 stroke-orange-400 stroke-2" />
            <circle cx="30" cy="50" r="4" className="fill-orange-400" />
          </svg>
          <svg viewBox="0 0 100 100" className="w-10 h-5 overflow-visible">
            <path d="M0 10 L30 10" className="fill-none stroke-orange-400 stroke-2 stroke-dasharray-[4,4] animate-pulse" />
            <polygon points="25,5 35,10 25,15" className="fill-orange-400" />
          </svg>
          <svg viewBox="0 0 100 100" className="w-8 h-8">
            <rect x="10" y="20" width="80" height="60" rx="3" className="fill-orange-500/20 stroke-orange-400 stroke-2" />
            <circle cx="70" cy="50" r="4" className="fill-orange-400" />
          </svg>
        </div>
      )}

      {/* Automation Workflows */}
      {(normTitle.includes('automation') || normTitle.includes('workflow')) && (
        <div className="flex gap-1.5 items-center">
          <svg viewBox="0 0 100 100" className="w-10 h-10 text-pink-400 animate-spin" style={{ animationDuration: '8s' }}>
            <circle cx="50" cy="50" r="22" className="fill-none stroke-pink-400 stroke-[4]" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="50"
                y1="50"
                x2={50 + 30 * Math.cos((deg * Math.PI) / 180)}
                y2={50 + 30 * Math.sin((deg * Math.PI) / 180)}
                className="stroke-pink-400 stroke-[5]"
              />
            ))}
          </svg>
          <svg viewBox="0 0 100 100" className="w-8 h-8 text-pink-400 animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse', marginTop: '8px' }}>
            <circle cx="50" cy="50" r="22" className="fill-none stroke-pink-400 stroke-[4]" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="50"
                y1="50"
                x2={50 + 30 * Math.cos((deg * Math.PI) / 180)}
                y2={50 + 30 * Math.sin((deg * Math.PI) / 180)}
                className="stroke-pink-400 stroke-[5]"
              />
            ))}
          </svg>
        </div>
      )}

      {/* UI/UX Development */}
      {(normTitle.includes('ui/ux') || normTitle.includes('ux')) && (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-fuchsia-400">
          <circle cx="35" cy="50" r="22" className="fill-fuchsia-500/10 stroke-fuchsia-400 stroke-2" />
          <circle cx="65" cy="50" r="22" className="fill-fuchsia-500/10 stroke-fuchsia-400 stroke-2" />
          <path d="M50 33 A22 22 0 0 0 50 67 A22 22 0 0 0 50 33" className="fill-fuchsia-400/35" />
        </svg>
      )}

      {/* Responsive Design */}
      {normTitle.includes('responsive') && (
        <div className="flex items-end gap-1.5 text-purple-400">
          <div className="w-16 h-12 border border-purple-400/60 rounded-md relative flex items-center justify-center">
            <div className="w-1 h-2 bg-purple-400/60 absolute bottom-[-3px]" />
            <div className="w-3 h-0.5 bg-purple-400/60 absolute bottom-[-4px]" />
          </div>
          <div className="w-5 h-8 border border-purple-400 rounded-sm" />
        </div>
      )}

      {/* Website Optimization (Speedometer) */}
      {normTitle.includes('optimization') && (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-cyan-400">
          <circle cx="50" cy="50" r="26" className="fill-none stroke-cyan-400/30 stroke-2" />
          <line x1="50" y1="50" x2="50" y2="28" className="stroke-cyan-400 stroke-[3] stroke-linecap-round" style={{
            animation: 'speedoAnim 1.6s ease-in-out infinite',
            transformOrigin: '50% 50%'
          }} />
          <circle cx="50" cy="50" r="3" className="fill-white" />
        </svg>
      )}

      {/* Label Text */}
      <span className="absolute bottom-3 text-[9px] text-white/35 uppercase tracking-widest font-mono select-none">
        {normTitle.includes('ai saas')
          ? 'Neural Engine'
          : normTitle.includes('full-stack')
          ? 'Terminal Compiler'
          : normTitle.includes('rocket') || normTitle.includes('startup')
          ? 'Ignition'
          : normTitle.includes('optimization')
          ? 'Lighthouse 100'
          : 'Service Asset'}
      </span>
    </div>
  )
}

export default function PortfolioShowcase() {
  const {
    projects,
    certificates,
    techStacks,
    loading,
  } = usePortfolio()

  const [activeTab, setActiveTab] =
    useState('projects')

  const [previewOpen, setPreviewOpen] =
    useState(false)

  const [previewImage, setPreviewImage] =
    useState('')

  const [showAllProjects, setShowAllProjects] =
    useState(false)

  const displayedProjects = showAllProjects
    ? projects
    : projects.slice(0, 3)

  return (
    <>
      {/* PREVIEW */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-md flex items-center justify-center px-6"
          >
            <button
              onClick={() => setPreviewOpen(false)}
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            >
              <X size={18} />
            </button>

            <motion.img
              initial={{
                scale: 0.92,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.92,
                opacity: 0,
              }}
              transition={{ duration: 0.35 }}
              src={previewImage}
              className="max-w-[88vw] max-h-[88vh] rounded-3xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="portfolio"
        className="w-full max-w-[1450px] mx-auto px-8 md:px-12 lg:px-20 pt-24 pb-24 text-white"
      >
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            Portfolio Showcase
          </h1>

          <p className="text-white/75 max-w-xl mx-auto text-sm md:text-base">
            Explore my journey through projects,
            certifications, and technical expertise.
          </p>
        </motion.div>

        {/* TAB */}
        <div className="flex justify-center mb-10">
          <div className="w-full max-w-3xl rounded-full border border-white/10 bg-white/5 p-2 flex gap-2 backdrop-blur-xl">
            {[
              'projects',
              'services',
              'techstack',
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab)

                  if (tab !== 'projects') {
                    setShowAllProjects(false)
                  }
                }}
                className={`flex-1 rounded-full py-3 text-sm transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-white/10 text-white'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {tab === 'projects'
                  ? 'Projects'
                  : tab === 'services'
                  ? 'Services'
                  : 'Tech Stack'}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45 }}
          >
            {/* PROJECTS */}
            {activeTab === 'projects' && (
              <div className="space-y-8">
                <motion.div
                  layout
                  transition={{
                    layout: {
                      duration: 0.75,
                      ease: smoothEase,
                    },
                  }}
                  className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 px-1"
                >
                  <AnimatePresence mode="popLayout">
                    {!loading &&
                      displayedProjects.map(
                        (item, i) => (
                          <motion.div
                            key={item.id}
                            layout
                            initial={{
                              opacity: 0,
                              y: 40,
                              scale: 0.96,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              scale: 1,
                            }}
                            exit={{
                              opacity: 0,
                              y: -30,
                              scale: 0.95,
                            }}
                            transition={{
                              duration: 0.55,
                              delay: i * 0.04,
                              ease: smoothEase,
                            }}
                          >
                            <PortfolioCard
                              index={i}
                              title={item.title}
                              description={
                                item.description
                              }
                              image={item.image_url}
                              live_url={item.live_url}
                              id={item.id}
                            />
                          </motion.div>
                        )
                      )}
                  </AnimatePresence>
                </motion.div>

                {/* SEE MORE / LESS */}
                {!loading &&
                  projects.length > 3 && (
                    <motion.div
                      layout
                      transition={{
                        duration: 0.6,
                        ease: smoothEase,
                      }}
                      className="flex justify-center"
                    >
                      <motion.button
                        layout
                        whileHover={{
                          scale: 1.04,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        onClick={() =>
                          setShowAllProjects(
                            !showAllProjects
                          )
                        }
                        className="px-6 py-3 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl text-sm text-white/75 hover:text-white transition flex items-center gap-2"
                      >
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={
                              showAllProjects
                                ? 'less'
                                : 'more'
                            }
                            initial={{
                              opacity: 0,
                              y: 8,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            exit={{
                              opacity: 0,
                              y: -8,
                            }}
                            transition={{
                              duration: 0.25,
                            }}
                            className="flex items-center gap-2"
                          >
                            {showAllProjects ? (
                              <>
                                <ChevronUp
                                  size={16}
                                />
                                See Less
                              </>
                            ) : (
                              <>
                                <ChevronDown
                                  size={16}
                                />
                                See More
                              </>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </motion.button>
                    </motion.div>
                  )}
              </div>
            )}

            {/* SERVICES */}
            {activeTab === 'services' && (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 px-1">
                {!loading &&
                  certificates.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{
                        opacity: 0,
                        y: 25,
                        scale: 0.96,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      transition={{
                        duration: 0.5,
                        delay: i * 0.04,
                      }}
                      whileHover={{ y: -4 }}
                      className="group rounded-[26px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
                    >
                      <div className="rounded-2xl overflow-hidden h-52">
                        <ServiceGraphic title={item.title} />
                      </div>

                      <h3 className="mt-4 text-[15px] font-semibold text-center text-white/90">
                        {item.title}
                      </h3>
                    </motion.div>
                  ))}
              </div>
            )}

            {/* TECH STACK */}
            {/* TECH STACK */}
{activeTab === 'techstack' && (
  <div className="min-h-[360px] flex justify-center">
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 max-w-5xl w-full">
      {!loading &&
        techStacks?.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 0.45,
              delay: index * 0.04,
            }}
            whileHover={{
              y: -5,
              scale: 1.04,
            }}
            className="group rounded-[24px] border border-white/10 bg-white/[0.04] backdrop-blur-xl flex flex-col items-center justify-center gap-3 h-[125px] w-[125px] mx-auto"
          >
            <div className="relative flex items-center justify-center">
              {/* GLOW */}
              <div className="absolute w-[70px] h-[70px] rounded-full bg-white/20 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500" />

              {(item.logo_url || item.image_url) ? (
                <img
                  src={item.logo_url || item.image_url}
                  alt={item.name}
                  className="relative z-10 w-[56px] h-[56px] object-contain"
                />
              ) : (
                <div className="relative z-10 w-[56px] h-[56px] rounded-2xl bg-white/10" />
              )}
            </div>

            <p className="text-[11px] text-white/80 text-center leading-tight px-2 line-clamp-1">
              {item.name}
            </p>
          </motion.div>
        ))}
    </div>
  </div>
)}
          </motion.div>
        </AnimatePresence>
      </section>
    </>
  )
}