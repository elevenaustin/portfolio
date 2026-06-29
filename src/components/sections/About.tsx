"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { Code, Award, Globe, FileText, ArrowUpRight } from "lucide-react";
import { supabase } from "@/lib/supabase";

/* ================== ANIMATION ================== */

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 35, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: 70, rotate: 2 },
  show: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const pop: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 25 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ================== COMPONENT ================== */

export default function About() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  const [projectCount, setProjectCount] = useState(0);
  const [certificateCount, setCertificateCount] = useState(0);
  const [isCVOpen, setIsCVOpen] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);

    check();
    window.addEventListener("resize", check);

    fetchStats();

    return () => window.removeEventListener("resize", check);
  }, []);

  const fetchStats = async () => {
    try {
      const { count: projects } = await supabase
        .from("projects")
        .select("*", { count: "exact", head: true });

      const { count: certificates } = await supabase
        .from("certificates")
        .select("*", { count: "exact", head: true });

      setProjectCount(projects || 0);
      setCertificateCount(certificates || 0);
    } catch {
      setProjectCount(0);
      setCertificateCount(0);
    }
  };

  const scrollToPortfolio = () => {
    const el = document.getElementById("portfolio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const printCV = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>Khushpreet_Singh_CV</title>
          <style>
            body { font-family: 'Inter', system-ui, -apple-system, sans-serif; margin: 40px; color: #0f172a; line-height: 1.5; background: #ffffff; }
            .header { border-bottom: 2px solid #1e293b; padding-bottom: 20px; margin-bottom: 25px; }
            .name { font-size: 32px; font-weight: 800; margin: 0 0 4px 0; color: #0f172a; letter-spacing: -0.5px; }
            .title { font-size: 16px; color: #475569; margin: 0 0 15px 0; font-weight: 500; }
            .contact-info { display: flex; gap: 25px; font-size: 13px; color: #475569; flex-wrap: wrap; }
            .contact-info a { color: #0f172a; text-decoration: none; font-weight: 600; }
            .section { margin-bottom: 25px; }
            .section-title { font-size: 14px; font-weight: 700; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; margin-bottom: 12px; letter-spacing: 0.5px; color: #0f172a; }
            .project-item { margin-bottom: 16px; page-break-inside: avoid; }
            .project-header { display: flex; justify-content: space-between; font-weight: 700; font-size: 14px; color: #0f172a; }
            .project-tech { font-size: 12px; color: #64748b; font-style: italic; margin-top: 2px; }
            .project-desc { font-size: 13px; color: #334155; margin-top: 4px; }
            .skills-list { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #334155; }
            .skill-category { font-weight: 700; color: #0f172a; }
            li { margin-bottom: 6px; }
            @media print {
              body { margin: 20px; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1 class="name">Khushpreet Singh</h1>
            <p class="title">Full-Stack Web Developer &amp; AI Product Builder</p>
            <div class="contact-info">
              <span>Email: <a href="mailto:igkhushishere@gmail.com">igkhushishere@gmail.com</a></span>
              <span>Instagram: @ig.khush_</span>
              <span>Location: Sangrur, Punjab, India</span>
            </div>
          </div>
          
          <div class="section">
            <div class="section-title">Professional Summary</div>
            <p style="font-size: 13px; margin: 0; color: #334155;">
              Highly motivated Full-Stack Developer and AI-powered product builder formerly known as <strong>ELEVEN</strong>. Experience building websites, scalable SaaS platforms, and dynamic web applications for agencies, startups, creators, and businesses. Specialized in combining premium custom UI/UX design with high-performance functionality.
            </p>
          </div>

          <div class="section">
            <div class="section-title">Key Project Showcase</div>
            
            <div class="project-item">
              <div class="project-header">
                <span>SimIntel</span>
                <span>simintel.online</span>
              </div>
              <div class="project-tech">Next.js, TypeScript, OpenAI API, Tailwind CSS, Python</div>
              <div class="project-desc">AI-powered simulation and intelligence platform for tech businesses.</div>
            </div>

            <div class="project-item">
              <div class="project-header">
                <span>Growth X Studio</span>
                <span>thegrowthxstudio.com</span>
              </div>
              <div class="project-tech">React, Framer Motion, Tailwind CSS, PostgreSQL</div>
              <div class="project-desc">Premium marketing agency web showcase with high-end animations.</div>
            </div>

            <div class="project-item">
              <div class="project-header">
                <span>Almost Zero</span>
                <span>almostzero.io</span>
              </div>
              <div class="project-tech">Vite, React, Tailwind CSS, Node.js</div>
              <div class="project-desc">Carbon tracking and sustainability analytics dashboard.</div>
            </div>

            <div class="project-item">
              <div class="project-header">
                <span>Bhullar Photography</span>
                <span>bhullarphotography.in</span>
              </div>
              <div class="project-tech">React, CSS, Framer Motion, LocalStorage</div>
              <div class="project-desc">Premium visual portfolio for a professional photography brand.</div>
            </div>

            <div class="project-item">
              <div class="project-header">
                <span>TryCrush AI</span>
                <span>trycrush.ai</span>
              </div>
              <div class="project-tech">React, Tailwind CSS, Supabase, LLM Integration</div>
              <div class="project-desc">AI SaaS application for dynamic user engagement and automation.</div>
            </div>

            <div class="project-item">
              <div class="project-header">
                <span>Digital Sitare</span>
                <span>digitalsitare.in</span>
              </div>
              <div class="project-tech">Next.js, React, Tailwind CSS, PostgreSQL</div>
              <div class="project-desc">Highly optimized landing pages and business platforms for startups.</div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Services &amp; Expertise</div>
            <ul style="font-size: 13px; margin: 0; padding-left: 18px; color: #334155;">
              <li><strong>AI SaaS Development</strong>: Custom LLM integrations, OpenAI agents, vector search, RAG pipelines.</li>
              <li><strong>Full-Stack Web Development</strong>: Fast and robust backend architectures with modern frontend frameworks.</li>
              <li><strong>Startup Websites &amp; SEO</strong>: High-converting landing pages built for loading speed, mobile responsive design, and search engine optimization.</li>
            </ul>
          </div>

          <div class="section">
            <div class="section-title">Technical Skills</div>
            <div class="skills-list">
              <div><span class="skill-category">Frontend Languages &amp; Libs:</span> TypeScript, JavaScript, HTML5, CSS3, React, Next.js, Framer Motion, Tailwind CSS</div>
              <div><span class="skill-category">Backend &amp; Databases:</span> Node.js, Express.js, PostgreSQL, Supabase, REST APIs</div>
              <div><span class="skill-category">Developer Tools &amp; Methods:</span> Git, GitHub, Vercel, Web3 integrations, SEO best practices</div>
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (isMobile === null) return null;

  const stats = [
    {
      icon: <Code size={16} />,
      value: String(projectCount),
      title: "PROJECTS",
    },
    {
      icon: <Award size={16} />,
      value: String(certificateCount),
      title: "SERVICES",
    },
    {
      icon: <Globe size={16} />,
      value: String(projectCount + certificateCount),
      title: "COMPLETED WORKS",
    },
  ];

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "flex-start",
        padding: isMobile ? "60px 24px 30px" : "80px 60px 30px 120px",
      }}
    >
      <div style={{ width: "100%" }}>
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "32px",
          }}
        >
          {/* LEFT */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, margin: "-80px" }}
            style={{
              maxWidth: "600px",
              width: "100%",
            }}
          >
            <motion.div variants={fadeUp} style={{ marginBottom: 16 }}>
              <span
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 12,
                  color: "var(--text-muted)",
                  letterSpacing: "0.2em",
                }}
              >
                ABOUT ME
              </span>
            </motion.div>

            <motion.div variants={fadeUp}>
              <div
                style={{
                  fontSize: isMobile ? 32 : "clamp(32px,5vw,46px)",
                  fontWeight: 800,
                  lineHeight: 1.03,
                  color: "var(--text-primary)",
                }}
              >
                <div>ELEVEN</div>
              </div>
            </motion.div>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 1.1,
                    delay: 0.2,
                  },
                },
              }}
              style={{
                marginTop: 18,
                fontSize: 14,
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                maxWidth: isMobile ? "100%" : "490px",
              }}
            >
              I'm ELEVEN, a full-stack web developer and AI-powered product builder who transforms ideas into high-performance digital products. I've built websites and SaaS platforms for startups, agencies, creators, and businesses. Every project is built with performance, scalability, clean architecture, and exceptional user experience in mind.
            </motion.p>

            {/* QUOTE */}
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.94 },
                show: {
                  opacity: 1,
                  scale: 1,
                  transition: {
                    duration: 0.9,
                    delay: 0.3,
                  },
                },
              }}
              style={{
                marginTop: 18,
                padding: "12px 25px",
                borderRadius: 10,
                border: "1px solid var(--border)",
                background: "var(--bg-card)",
                fontSize: 12,
                fontStyle: "italic",
                display: "inline-block",
                width: "fit-content",
              }}
            >
              “Turning ideas into high-performance, modern digital products.”
            </motion.div>

            {/* BUTTONS */}
            <motion.div
              variants={fadeUp}
              style={{
                display: "flex",
                gap: 10,
                marginTop: 18,
                flexWrap: "wrap",
              }}
            >
              {/* DOWNLOAD CV */}
              <button
                onClick={() => setIsCVOpen(true)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "10px 18px",
                  borderRadius: 8,
                  border: "1px solid white",
                  background: "white",
                  color: "black",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "transform 0.25s ease, opacity 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-2px) scale(1.03)";
                  e.currentTarget.style.opacity = "0.92";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.opacity = "1";
                }}
              >
                <FileText size={14} />
                Download CV
              </button>

              {/* VIEW PROJECTS */}
              <button
                onClick={scrollToPortfolio}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "10px 18px",
                  borderRadius: 8,
                  border: "1px solid white",
                  background: "transparent",
                  color: "white",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "transform 0.25s ease, opacity 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-2px) scale(1.03)";
                  e.currentTarget.style.opacity = "0.85";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.opacity = "1";
                }}
              >
                <ArrowUpRight size={14} />
                View Projects
              </button>
            </motion.div>
          </motion.div>

          {/* IMAGE */}
          {!isMobile && (
            <motion.div
              variants={slideLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false }}
              style={{
                width: "48%",
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <div
                style={{
                  padding: 12,
                  borderRadius: "50%",
                  border: "1px solid var(--border)",
                  transform: "translateX(-80px)",
                }}
              >
                <img
                  src="/assets/PP.jpg"
                  alt="Profile"
                  style={{
                    width: 240,
                    height: 240,
                    borderRadius: "50%",
                    objectFit: "cover",
                    display: "block",
                    filter: "grayscale(100%) contrast(1.25) brightness(0.95)",
                  }}
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* CARDS */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false }}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
            gap: 18,
            marginTop: 36,
          }}
        >
          {stats.map((item, i) => (
            <motion.div
              key={i}
              variants={pop}
              whileHover={{ scale: 1.03 }}
              style={{
                position: "relative",
                padding: 18,
                borderRadius: 16,
                border: "1px solid var(--border)",
                background: "var(--bg-card)",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  border: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 10,
                }}
              >
                {item.icon}
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                {item.value}
              </div>

              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "0.08em",
                }}
              >
                {item.title}
              </div>

              <div
                onClick={scrollToPortfolio}
                style={{
                  position: "absolute",
                  bottom: 14,
                  right: 14,
                  cursor: "pointer",
                }}
              >
                <ArrowUpRight size={15} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CV PREVIEW MODAL */}
      {isCVOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "#ffffff",
              color: "#0f172a",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "750px",
              maxHeight: "90vh",
              overflowY: "auto",
              position: "relative",
              boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 24px",
                borderBottom: "1px solid #e2e8f0",
                background: "#f8fafc",
                position: "sticky",
                top: 0,
                zIndex: 10,
                borderTopLeftRadius: "16px",
                borderTopRightRadius: "16px",
              }}
            >
              <span style={{ fontWeight: 700, fontSize: "14px", color: "#475569" }}>
                RESUME PREVIEW
              </span>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={printCV}
                  style={{
                    background: "linear-gradient(135deg, #ff3b30 0%, #af52de 100%)",
                    color: "white",
                    border: "none",
                    padding: "6px 14px",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "opacity 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Print / Download PDF
                </button>
                <button
                  onClick={() => setIsCVOpen(false)}
                  style={{
                    background: "#e2e8f0",
                    color: "#475569",
                    border: "none",
                    padding: "6px 14px",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Close
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div style={{ padding: "40px", fontSize: "13px", lineHeight: "1.6", textAlign: "left" }}>
              {/* Header */}
              <div style={{ borderBottom: "2px solid #1e293b", paddingBottom: "15px", marginBottom: "20px" }}>
                <h1 style={{ fontSize: "28px", fontWeight: 800, margin: "0 0 4px 0", color: "#0f172a", letterSpacing: "-0.5px" }}>
                  Khushpreet Singh
                </h1>
                <p style={{ fontSize: "15px", color: "#475569", margin: "0 0 10px 0", fontWeight: 500 }}>
                  Full-Stack Web Developer &amp; AI Product Builder
                </p>
                <div style={{ display: "flex", gap: "25px", fontSize: "12px", color: "#64748b", flexWrap: "wrap" }}>
                  <span>Email: <a href="mailto:igkhushishere@gmail.com" style={{ color: "#0f172a", textDecoration: "none", fontWeight: 600 }}>igkhushishere@gmail.com</a></span>
                  <span>Instagram: <strong>@ig.khush_</strong></span>
                  <span>Location: <strong>Sangrur, Punjab, India</strong></span>
                </div>
              </div>

              {/* Bio */}
              <div style={{ marginBottom: "20px" }}>
                <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", color: "#0f172a", borderBottom: "1px solid #cbd5e1", paddingBottom: "4px", marginBottom: "8px", letterSpacing: "0.5px" }}>
                  Professional Summary
                </h2>
                <p style={{ margin: 0, color: "#334155" }}>
                  Highly motivated Full-Stack Developer and AI-powered product builder formerly known as <strong>ELEVEN</strong>. Experience building websites, scalable SaaS platforms, and dynamic web applications for agencies, startups, creators, and businesses. Specialized in combining premium custom UI/UX design with high-performance functionality.
                </p>
              </div>

              {/* Projects */}
              <div style={{ marginBottom: "20px" }}>
                <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", color: "#0f172a", borderBottom: "1px solid #cbd5e1", paddingBottom: "4px", marginBottom: "12px", letterSpacing: "0.5px" }}>
                  Key Project Showcase
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, color: "#0f172a" }}>
                      <span>SimIntel</span>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>simintel.online</span>
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b", fontStyle: "italic", margin: "1px 0" }}>Next.js, TypeScript, OpenAI API, Tailwind CSS, Python</div>
                    <div style={{ color: "#334155" }}>AI-powered simulation and intelligence platform for tech businesses.</div>
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, color: "#0f172a" }}>
                      <span>Growth X Studio</span>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>thegrowthxstudio.com</span>
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b", fontStyle: "italic", margin: "1px 0" }}>React, Framer Motion, Tailwind CSS, PostgreSQL</div>
                    <div style={{ color: "#334155" }}>Premium marketing agency web showcase with high-end animations.</div>
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, color: "#0f172a" }}>
                      <span>Almost Zero</span>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>almostzero.io</span>
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b", fontStyle: "italic", margin: "1px 0" }}>Vite, React, Tailwind CSS, Node.js</div>
                    <div style={{ color: "#334155" }}>Carbon tracking and sustainability analytics dashboard.</div>
                  </div>
                </div>
              </div>

              {/* Core Services */}
              <div style={{ marginBottom: "20px" }}>
                <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", color: "#0f172a", borderBottom: "1px solid #cbd5e1", paddingBottom: "4px", marginBottom: "8px", letterSpacing: "0.5px" }}>
                  Services &amp; Expertise
                </h2>
                <ul style={{ margin: 0, paddingLeft: "18px", color: "#334155" }}>
                  <li style={{ marginBottom: "4px" }}><strong>AI SaaS Development</strong>: Custom LLM integrations, OpenAI agents, vector search, RAG pipelines.</li>
                  <li style={{ marginBottom: "4px" }}><strong>Full-Stack Web Development</strong>: Fast and robust backend architectures with modern frontend frameworks.</li>
                  <li style={{ marginBottom: "4px" }}><strong>Startup Websites &amp; SEO</strong>: High-converting landing pages built for loading speed, mobile responsive design, and search engine optimization.</li>
                </ul>
              </div>

              {/* Skills */}
              <div>
                <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", color: "#0f172a", borderBottom: "1px solid #cbd5e1", paddingBottom: "4px", marginBottom: "8px", letterSpacing: "0.5px" }}>
                  Technical Skills
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", color: "#334155" }}>
                  <div><strong>Frontend Languages &amp; Libs:</strong> TypeScript, JavaScript, HTML5, CSS3, React, Next.js, Framer Motion, Tailwind CSS</div>
                  <div><strong>Backend &amp; Databases:</strong> Node.js, Express.js, PostgreSQL, Supabase, REST APIs</div>
                  <div><strong>Developer Tools &amp; Methods:</strong> Git, GitHub, Vercel, Web3 integrations, SEO best practices</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
