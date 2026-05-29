import { useState } from 'react'
import logo from './assets/logo.jpeg'
import {
  Cpu,
  BookOpen,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Sparkles,
  Users,
  Star,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Menu,
  X,
  GraduationCap,
  School,
  ShieldCheck,
  Laptop2,
  BadgeCheck,
  Clock3,
  Building2,
  Globe,
  HelpCircle,
  Layers3,
} from 'lucide-react'

const programs = [
  {
    icon: Cpu,
    title: 'VLSI Design Verification',
    desc: 'SystemVerilog, UVM, assertions, coverage, scoreboards, and hands-on verification flow.',
  },
  {
    icon: BookOpen,
    title: 'RTL Design',
    desc: 'Logic design, RTL coding, synthesis basics, and timing awareness for real projects.',
  },
  {
    icon: Briefcase,
    title: 'Interview Preparation',
    desc: 'Resume support, mock interviews, aptitude practice, and placement-focused guidance.',
  },
  {
    icon: Layers3,
    title: 'Digital Design Basics',
    desc: 'Combinational logic, sequential logic, FSMs, and core digital fundamentals.',
  },
]

const highlights = [
  'Industry-oriented curriculum',
  'Premium lab-style learning',
  'Mentor support and doubt clearing',
  'Placement-focused training',
]

const companies = ['Intel', 'Qualcomm', 'AMD', 'NVIDIA', 'Synopsys', 'Cadence', 'HCL', 'Tata Elxsi']

const curriculum = [
  'Digital logic fundamentals',
  'Verilog and SystemVerilog',
  'UVM testbench basics',
  'Assertions and coverage',
  'RTL design and synthesis',
  'Timing concepts and STA basics',
  'Interview preparation',
  'Resume and project guidance',
]

const trainers = [
  {
    name: 'Lead Mentor',
    role: 'VLSI verification and interview support',
    icon: BadgeCheck,
  },
  {
    name: 'Lab Mentor',
    role: 'Hands-on sessions and doubt clearing',
    icon: Laptop2,
  },
  {
    name: 'Batch Coordinator',
    role: 'Schedule planning and student follow-up',
    icon: Clock3,
  },
]

const testimonials = [
  {
    name: 'Student Feedback',
    text: 'Clear teaching style, practical sessions, and strong placement guidance.',
  },
  {
    name: 'Training Experience',
    text: 'A modern, focused environment for building core VLSI skills.',
  },
  {
    name: 'Career Support',
    text: 'Helpful mentoring for interviews, projects, and resume preparation.',
  },
]

const faqs = [
  {
    q: 'What course is best for beginners?',
    a: 'The VLSI Design Verification track is a strong starting point for beginners who want to enter the semiconductor industry.',
  },
  {
    q: 'Do you provide placement support?',
    a: 'Yes. This page is structured for placement-focused training, interview preparation, and resume support.',
  },
  {
    q: 'What are the batch timings?',
    a: 'Temporary timing for now: 9:00 AM to 11:00 AM, 2:00 PM to 4:00 PM, and 6:00 PM to 8:00 PM.',
  },
  {
    q: 'Where is the institute located?',
    a: 'Temporary Hyderabad address: 2nd Floor, Metro Plaza, Ameerpet, Hyderabad, Telangana 500016.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen scroll-smooth bg-[#070b1a] text-white">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#070b1a]/90 px-4 py-4 backdrop-blur-xl md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="#" className="flex items-center gap-3" onClick={closeMenu}>
            <img
              src={logo}
              alt="Elite Silicon Logo"
              className="h-12 w-12 rounded-xl object-contain bg-white/5 p-1 ring-1 ring-white/10"
            />
            <div>
              <h1 className="text-lg font-bold tracking-wide md:text-xl">
                ELITE SILICON
              </h1>
              <p className="text-xs text-cyan-300 md:text-sm">
                Empowering VLSI Careers
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a href="#about" className="hover:text-cyan-300">About</a>
            <a href="#programs" className="hover:text-cyan-300">Programs</a>
            <a href="#curriculum" className="hover:text-cyan-300">Curriculum</a>
            <a href="#testimonials" className="hover:text-cyan-300">Testimonials</a>
            <a href="#contact" className="hover:text-cyan-300">Contact</a>
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 font-semibold text-cyan-200 transition hover:bg-cyan-500/20 md:inline-flex"
          >
            Enquire Now
            <ChevronRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-white md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="mx-auto mt-4 max-w-7xl rounded-2xl border border-white/10 bg-black/30 p-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm text-white/80">
              <a href="#about" onClick={closeMenu} className="rounded-xl px-3 py-2 hover:bg-white/5">About</a>
              <a href="#programs" onClick={closeMenu} className="rounded-xl px-3 py-2 hover:bg-white/5">Programs</a>
              <a href="#curriculum" onClick={closeMenu} className="rounded-xl px-3 py-2 hover:bg-white/5">Curriculum</a>
              <a href="#testimonials" onClick={closeMenu} className="rounded-xl px-3 py-2 hover:bg-white/5">Testimonials</a>
              <a href="#contact" onClick={closeMenu} className="rounded-xl px-3 py-2 hover:bg-white/5">Contact</a>
              <a
                href="#contact"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 font-semibold text-cyan-200"
              >
                Enquire Now
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <section className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              Premium VLSI Training Institute
            </div>

            <h2 className="max-w-xl text-4xl font-extrabold leading-tight md:text-6xl">
              Build a Career in{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                VLSI Design Verification
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
              ELITE SILICON helps students learn industry-ready VLSI skills with mentor support, practical labs,
              and placement-focused guidance.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]"
              >
                Explore Programs <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Talk to Us
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75"
                >
                  <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="absolute -right-8 bottom-8 h-24 w-24 rounded-full bg-indigo-500/20 blur-3xl" />

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/50">Training Highlights</p>
                  <p className="text-2xl font-bold">Career Ready Path</p>
                </div>
                <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                  Admissions Open
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#10182e] p-5">
                  <h3 className="text-4xl font-bold text-cyan-400">500+</h3>
                  <p className="mt-2 text-gray-300">Students Trained</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#10182e] p-5">
                  <h3 className="text-4xl font-bold text-cyan-400">50+</h3>
                  <p className="mt-2 text-gray-300">Hiring Partners</p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-cyan-400/15 bg-gradient-to-r from-cyan-400/10 to-indigo-400/10 p-5">
                <div className="flex items-center gap-3 text-sm text-cyan-100">
                  <Users className="h-4 w-4" />
                  Personalized mentoring, practical sessions, and interview preparation.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">About</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">A focused institute for VLSI careers</h2>
          <p className="mt-4 max-w-3xl leading-7 text-white/70">
            ELITE SILICON is designed to help learners build practical VLSI skills with a premium learning experience,
            structured mentoring, and career-oriented preparation.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <School className="h-5 w-5 text-cyan-300" />
              <p className="mt-3 font-semibold">Modern Training</p>
              <p className="mt-2 text-sm text-white/65">Clean teaching flow and practical focus.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <ShieldCheck className="h-5 w-5 text-cyan-300" />
              <p className="mt-3 font-semibold">Trusted Guidance</p>
              <p className="mt-2 text-sm text-white/65">Mentor support, project support, and interview prep.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <Users className="h-5 w-5 text-cyan-300" />
              <p className="mt-3 font-semibold">Placement Support</p>
              <p className="mt-2 text-sm text-white/65">Training that aligns with industry expectations.</p>
            </div>
          </div>
        </section>

        <section id="programs" className="mt-20">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Programs</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Designed for VLSI careers</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {programs.map((program) => {
              const Icon = program.icon
              return (
                <div
                  key={program.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 ring-1 ring-cyan-400/20">
                    <Icon className="h-6 w-6 text-cyan-300" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{program.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">{program.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section id="curriculum" className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Curriculum</p>
          <h2 className="mt-3 text-3xl font-bold">What students learn</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {curriculum.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Placement Support</p>
          <h2 className="mt-3 text-3xl font-bold">Companies students aim for</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {companies.map((company) => (
              <div
                key={company}
                className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/75"
              >
                {company}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Trainers</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Learning support</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {trainers.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.name}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <Icon className="h-6 w-6 text-cyan-300" />
                  <h3 className="mt-4 text-xl font-semibold">{item.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">{item.role}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section id="testimonials" className="mt-20">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Testimonials</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">What students value</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <Star className="h-5 w-5 text-cyan-300" />
                <h3 className="mt-4 text-lg font-semibold">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-cyan-300/80">
            <HelpCircle className="h-4 w-4" />
            <p className="text-sm uppercase tracking-[0.3em]">FAQ</p>
          </div>
          <h2 className="mt-3 text-3xl font-bold">Common questions</h2>

          <div className="mt-6 grid gap-4">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              return (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5 text-left transition hover:bg-white/5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold text-white">{item.q}</p>
                    <ChevronRight className={`h-5 w-5 shrink-0 transition ${isOpen ? 'rotate-90' : ''}`} />
                  </div>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-7 text-white/65">{item.a}</p>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        <section id="contact" className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-bold">Contact</h2>
            <div className="mt-6 space-y-4 text-white/75">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-cyan-300" />
                <span>+91 9164770162</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-cyan-300" />
                <span>elitesilicon@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-cyan-300" />
                <span>2nd Floor, Metro Plaza, Ameerpet, Hyderabad, Telangana 500016</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5 text-cyan-300" />
                <span>Mon–Sat: 9:00 AM – 8:00 PM</span>
              </div>
            </div>

            <a
              href="mailto:elitesilicon@gmail.com"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]"
            >
              Talk to Us <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 to-indigo-400/10 p-8">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-cyan-300" />
              <h3 className="text-2xl font-bold">Ready to grow?</h3>
            </div>
            <p className="mt-4 leading-7 text-white/70">
              Temporary details are added now. Later you can replace them with the final institute address, timings,
              fees, and actual social links.
            </p>

            <div className="mt-6 grid gap-3 text-sm text-white/75">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                Course fee: Contact for details
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                Batch timings: 9 AM – 11 AM, 2 PM – 4 PM, 6 PM – 8 PM
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                Address: Ameerpet, Hyderabad
              </div>
            </div>
          </div>
        </section>
      </main>

      <a
        href="https://wa.me/919164770162"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-green-500 px-4 py-3 font-semibold text-white shadow-lg shadow-green-950/30 transition hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
        WhatsApp
      </a>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© 2026 ELITE SILICON. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-cyan-300">
              About
            </a>
            <a href="#programs" className="hover:text-cyan-300">
              Programs
            </a>
            <a href="#contact" className="hover:text-cyan-300">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App