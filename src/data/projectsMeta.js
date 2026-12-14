export const PORTFOLIO_PROJECTS = [
  {
    id: "school-mis",
    number: "01) MANAGEMENT SYSTEM",
    titleHighlight: "School MIS",
    titleRest: "Management System",
    featured: true,
    wallpaperKey: "schoolMis",
    alt: "School Management Information System 3D dashboard showcase",
    tech: ["React", "Vite", "TypeScript", "Tailwind CSS", "Supabase (PostgreSQL)", "Auth & Row Level Security"],
    description:
      "Students, attendance, exams, and fees in one responsive admin dashboard — with role-based access for Super Admin, Principal, and Staff, printable fee vouchers, and analytics.",
    problem: "School admin work spread across registers and spreadsheets, with no control over who can see or change what.",
    built: "A management system with role-based access (Super Admin / Principal / Staff), attendance, exams, fees with printable vouchers, and analytics — backed by Supabase (PostgreSQL, Auth, Row Level Security).",
    note: "The live demo opens straight into a populated dashboard, so you can see exactly how it works.",
    liveUrl: "https://mis-for-school.vercel.app/",
    githubUrl: "https://github.com/humayoonhaider/MIS-FOR-SCHOOL",
  },
  {
    id: "meridian-mdcat",
    number: "02) MEDICAL PREP PORTAL",
    titleHighlight: "Meridian MDCAT",
    titleRest: "Preparation Library",
    featured: false,
    wallpaperKey: "meridianMdcat",
    alt: "Meridian MDCAT medical entrance preparation portal 3D showcase",
    tech: ["React.js", "Cloudflare Workers", "MCQs Engine", "Timed Drills", "Responsive UI"],
    description:
      "An MDCAT preparation portal with structured MCQs, timed practice drills, subject libraries, and access-card validation.",
    problem: "Students need structured, timed MDCAT practice in one place.",
    built: "A preparation library with MCQ practice, timed drills, subject-wise content, and access-card validation.",
    note: "Private access: entry is access-card based, so visitors cannot browse inside freely. Screenshots or a guided demo are available on request.",
    liveUrl: "https://mdcat.zenvex.workers.dev/",
  },
  {
    id: "aurelia-grand-hotel",
    number: "03) LUXURY HOSPITALITY — CONCEPT DEMO",
    titleHighlight: "Aurelia Grand",
    titleRest: "Hotel Islamabad",
    featured: false,
    wallpaperKey: "aureliaHotel",
    alt: "Aurelia Grand Hotel luxury hospitality showcase in Islamabad",
    tech: ["React.js", "Modern UI/UX", "Booking Flow", "Responsive Design"],
    description:
      "A concept-demo hotel website with suite exploration and a responsive reservation journey, so guests can browse and enquire without friction.",
    problem: "Guests need to explore rooms and start a booking easily, on any device.",
    built: "A responsive hotel site with suite listings and a clear booking flow.",
    note: "Concept demo for a fictional hotel, built to show the booking experience a real property could offer.",
    liveUrl: "https://aureliagrandhotel.vercel.app/",
  },
  {
    id: "nova-robotics",
    number: "04) 3D AI ROBOTICS",
    titleHighlight: "NOVA",
    titleRest: "Cinematic 3D Robotics",
    featured: false,
    wallpaperKey: "novaRobotics",
    alt: "NOVA cinematic 3D AI humanoid robotics interface showcase",
    tech: ["Three.js", "React.js", "WebGL 3D", "Telemetry UI"],
    description:
      "An interactive 3D robotics showcase with real-time telemetry-style visualization — a selected experiment in WebGL product presentation.",
    problem: "Complex products are hard to present with static images.",
    built: "An interactive Three.js/WebGL showcase with a telemetry-style interface.",
    liveUrl: "https://novarobots.vercel.app/",
  },
  {
    id: "zenvex-ai",
    number: "05) INTELLIGENT WORKSPACE",
    titleHighlight: "ZENVEX AI",
    titleRest: "Neural Workspace",
    featured: false,
    wallpaperKey: "zenvexAi",
    alt: "ZENVEX AI intelligent neural workspace 3D showcase",
    tech: ["React.js", "Multimodal AI", "Cloudflare Workers", "Live Vision", "Voice UI"],
    description:
      "An AI workspace experiment with multimodal interaction, live vision, voice UI, and persistent authentication.",
    problem: "AI tools often feel fragmented across separate interfaces.",
    built: "A single workspace combining chat, live vision, and voice interaction.",
    liveUrl: "https://zenvexai.zenvex.workers.dev/",
  },
];

/**
 * Computes clamped 3D card tilt angles (in degrees) from relative pointer position.
 */
export function computeCardTilt(relX, relY, maxDeg = 6) {
  const clampedX = Math.max(0, Math.min(1, relX));
  const clampedY = Math.max(0, Math.min(1, relY));
  const rotateY = (clampedX - 0.5) * 2 * maxDeg;
  const rotateX = (0.5 - clampedY) * 2 * maxDeg;
  return {
    rotateX: Number(rotateX.toFixed(2)),
    rotateY: Number(rotateY.toFixed(2)),
  };
}
