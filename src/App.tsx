import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Blocks,
  BriefcaseBusiness,
  Building2,
  ChartColumnBig,
  CircleGauge,
  Factory,
  Flame,
  Globe2,
  HeartPulse,
  Layers3,
  Leaf,
  LineChart,
  MapPinned,
  MonitorCog,
  PlugZap,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Trophy,
  Warehouse,
} from 'lucide-react'

type ProjectFilter = 'All' | 'Textile' | 'Healthcare' | 'Oil & Gas' | 'Commercial'

type NavItem = {
  label: string
  href: string
}

type Stat = {
  value: string
  label: string
}

type FeatureCard = {
  title: string
  description: string
  icon: typeof Globe2
}

type IndustryCard = {
  title: string
  description: string
  image: string
  icon: typeof Factory
}

type ServiceCard = {
  title: string
  description: string
  icon: typeof SunMedium
}

type ProjectCard = {
  title: string
  category: ProjectFilter
  capacity: string
  location: string
  overview: string
  image: string
}

type MetricCard = {
  value: string
  label: string
}

type PartnerGroup = {
  title: string
  items: string[]
}

const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Industries', href: '#industries' },
  { label: 'Projects', href: '#projects' },
  { label: 'Technology', href: '#technology' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

const heroStats: Stat[] = [
  { value: '8.26+ MW', label: 'Installed Across Pakistan' },
  { value: '21+', label: 'Projects Delivered' },
  { value: '900 kW', label: 'In Progress' },
  { value: '7+', label: 'Industries Served Nationwide' },
]

const featureCards: FeatureCard[] = [
  {
    title: 'Nationwide Presence',
    description: 'Execution capability across Punjab, Sindh, KPK, and strategic industrial corridors.',
    icon: MapPinned,
  },
  {
    title: 'In-House Supply Chain',
    description: 'Tighter control on procurement, quality, and delivery schedules for bankable outcomes.',
    icon: Layers3,
  },
  {
    title: 'Multi-OEM Flexibility',
    description: 'Best-fit technology stacks across Tier-1 module, inverter, and storage manufacturers.',
    icon: Blocks,
  },
  {
    title: 'Industrial Energy Expertise',
    description: 'Built for heavy-load operations, peak shaving, process continuity, and plant resilience.',
    icon: BriefcaseBusiness,
  },
]

const industries: IndustryCard[] = [
  {
    title: 'Textile & Manufacturing',
    description: 'Production-grade solar and storage systems built around continuous loads and energy-intensive operations.',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80',
    icon: Factory,
  },
  {
    title: 'Cold Chain & Storage',
    description: 'Resilient power strategies for refrigeration, cold warehouses, and temperature-sensitive inventory.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    icon: Warehouse,
  },
  {
    title: 'Oil, Gas & Energy Infrastructure',
    description: 'Reliable distributed energy for terminals, stations, and mission-critical infrastructure environments.',
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',
    icon: Flame,
  },
  {
    title: 'Healthcare',
    description: 'Clean energy and backup stability for hospitals, diagnostic centers, and clinical operations.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    icon: HeartPulse,
  },
  {
    title: 'Automotive',
    description: 'Smart energy architecture for assembly lines, showrooms, workshops, and mobility-linked facilities.',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80',
    icon: Activity,
  },
  {
    title: 'Glass Industry',
    description: 'Optimized generation and load-balancing for high-temperature industrial process environments.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    icon: ShieldCheck,
  },
  {
    title: 'Commercial & Recreation',
    description: 'Premium on-site energy systems for commercial buildings, mixed-use assets, and destination venues.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    icon: Building2,
  },
]

const services: ServiceCard[] = [
  { title: 'On-Grid Solar Systems', description: 'Industrial PV systems engineered for maximum yield and stable utility integration.', icon: SunMedium },
  { title: 'Hybrid Solar Systems', description: 'Blended generation and storage architectures for higher uptime and energy control.', icon: PlugZap },
  { title: 'Off-Grid Solar Systems', description: 'Autonomous power systems for remote, constrained, or off-network operations.', icon: Globe2 },
  { title: 'Industrial Battery Energy Storage', description: 'Containerized and plant-level BESS engineered for operational resilience.', icon: BatteryCharging },
  { title: 'Peak Shaving Solutions', description: 'Demand-charge optimization strategies for heavy industrial consumption profiles.', icon: CircleGauge },
  { title: 'Backup Power Systems', description: 'Critical continuity layers for healthcare, industrial, and commercial operations.', icon: ShieldCheck },
  { title: 'Load Management Systems', description: 'Dynamic control strategies aligned with facility-specific demand patterns.', icon: Activity },
  { title: 'Solar + Storage Integration', description: 'One-stack energy architecture connecting generation, storage, and control logic.', icon: Sparkles },
  { title: 'Design & Feasibility Studies', description: 'Technical and financial assessments to de-risk project decisions before deployment.', icon: LineChart },
  { title: 'Operations & Maintenance', description: 'Lifecycle performance services focused on uptime, safety, and long-term returns.', icon: Trophy },
  { title: 'Remote Monitoring', description: 'Live dashboards and alarms for generation, storage, savings, and system events.', icon: MonitorCog },
  { title: 'NEPRA Licensing Support', description: 'Structured support for approvals, documentation, and utility-facing coordination.', icon: Leaf },
  { title: 'Equipment Supply', description: 'Bankable component sourcing with flexibility across leading global OEMs.', icon: Blocks },
]

const projects: ProjectCard[] = [
  {
    title: 'Al Badar Group (3 Sites)',
    category: 'Textile',
    capacity: 'Multi-site portfolio',
    location: 'Punjab',
    overview: 'Coordinated rooftop deployment across multiple industrial sites with performance-focused engineering.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Ibrahim Textile',
    category: 'Textile',
    capacity: '1 MW',
    location: 'Punjab',
    overview: 'Large-scale solar EPC designed for manufacturing efficiency and long-horizon energy savings.',
    image: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Good Luck Industries',
    category: 'Commercial',
    capacity: 'Industrial solar system',
    location: 'Pakistan',
    overview: 'High-performance solar deployment supporting industrial demand reduction and energy stability.',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'IBN-Siddique',
    category: 'Commercial',
    capacity: '600 kW',
    location: 'Punjab',
    overview: 'Facility-scale installation focused on dependable daytime generation and commercial savings.',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Al Harnain',
    category: 'Commercial',
    capacity: '500 kW',
    location: 'Punjab',
    overview: 'Optimized rooftop solar system tailored around site conditions and energy usage behavior.',
    image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Bismillah Cold Storage',
    category: 'Commercial',
    capacity: 'Cold chain energy system',
    location: 'Punjab',
    overview: 'Energy architecture supporting refrigeration-heavy operations with better cost control.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Attock Petroleum Bulk Oil Terminal',
    category: 'Oil & Gas',
    capacity: 'Infrastructure deployment',
    location: 'Pakistan',
    overview: 'Distributed clean-energy solution for strategic petroleum infrastructure with strict reliability requirements.',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'APL Filling Station',
    category: 'Oil & Gas',
    capacity: 'Commercial forecourt system',
    location: 'Pakistan',
    overview: 'Power optimization solution for fuel retail operations with modern energy asset integration.',
    image: 'https://images.unsplash.com/photo-1544737151-6e4b2863f5cf?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'PIMS Hospital Peshawar',
    category: 'Healthcare',
    capacity: '450 kW',
    location: 'Peshawar',
    overview: 'Healthcare-focused solar system built to strengthen reliability and lower electricity spend.',
    image: 'https://images.unsplash.com/photo-1580281657527-47d53244d10d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Toyota Rawal Motors',
    category: 'Commercial',
    capacity: 'Automotive facility system',
    location: 'Islamabad',
    overview: 'Premium commercial deployment aligning clean energy with brand-grade operational environments.',
    image: 'https://images.unsplash.com/photo-1517949908118-7212b03e17c8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Ghani Glass Head Office',
    category: 'Commercial',
    capacity: 'Corporate solar system',
    location: 'Punjab',
    overview: 'Head-office solar installation designed for visibility, performance, and long-term energy savings.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Theme Park Lahore',
    category: 'Commercial',
    capacity: '900 kW In Progress',
    location: 'Lahore',
    overview: 'Large active project delivering renewable infrastructure for a high-footfall recreational site.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
]

const partnerGroups: PartnerGroup[] = [
  { title: 'Panels', items: ['LONGi', 'Jinko Solar', 'JA Solar', 'Canadian Solar', 'Astronergy', 'Trina Solar'] },
  { title: 'Inverters', items: ['Growatt', 'FoxESS', 'Knox', 'Crown Micro', 'Huawei', 'T Solar', 'Solis'] },
]

const metrics: MetricCard[] = [
  { value: '21+', label: 'Projects Completed' },
  { value: '8.26+ MW', label: 'Installed' },
  { value: '900 kW', label: 'In Progress' },
  { value: '7+', label: 'Industries Served' },
  { value: 'NEPRA', label: 'Licensing & Compliance' },
  { value: 'AEDB', label: 'Energy Ecosystem Alignment' },
  { value: 'PEC', label: 'Engineering Credentials' },
  { value: 'FBR', label: 'Regulatory Registration' },
  { value: 'PRA', label: 'Provincial Compliance' },
  { value: 'LESCO', label: 'Utility Interface Experience' },
  { value: '7 Members', label: 'Leadership Board' },
]

const differentiators: FeatureCard[] = [
  { title: 'One Vendor, Full Stack Solutions', description: 'From generation strategy to storage deployment and lifecycle services.', icon: Layers3 },
  { title: 'Generation + Storage Expertise', description: 'Integrated solar and BESS capability for reliable industrial operations.', icon: BatteryCharging },
  { title: 'Multi-OEM Flexibility', description: 'Technology neutrality that aligns solution design with site-specific needs.', icon: Blocks },
  { title: 'Cross-Sector Experience', description: 'Execution insight across manufacturing, healthcare, oil and gas, and commercial assets.', icon: BriefcaseBusiness },
  { title: 'In-House Supply Chain', description: 'Stronger schedule control, quality assurance, and commercial agility.', icon: Warehouse },
  { title: 'Faster Delivery', description: 'Execution frameworks built for industrial timelines and staged commissioning.', icon: ArrowRight },
  { title: 'Competitive Pricing', description: 'Value engineering without compromising equipment bankability or project quality.', icon: ChartColumnBig },
  { title: 'GridFlex Technology', description: 'Storage framework for peak shaving, load management, and backup stability.', icon: CircleGauge },
  { title: 'SolarSense Monitoring Platform', description: 'Live visibility into system performance, analytics, alerts, and savings.', icon: MonitorCog },
]

const filterOptions: ProjectFilter[] = ['All', 'Textile', 'Healthcare', 'Oil & Gas', 'Commercial']

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-500">{eyebrow}</p>
      <h2 className="text-4xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">{description}</p>
    </div>
  )
}

function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()
    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  return (
    <div className="bg-[#F7F9FC] text-slate-900">
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#081B29]/85 shadow-2xl shadow-slate-950/20 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3 text-white">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#1ED760] backdrop-blur-md">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Green Tech Power</p>
              <p className="text-xs text-slate-300">Engineering Pvt Ltd Group</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex text-white">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-white transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="rounded-full border border-emerald-400/50 bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-[#1ED760]"
          >
            Request Consultation
          </a>
        </div>
      </motion.header>

      <main>
        <section id="home" className="relative isolate min-h-screen overflow-hidden bg-[#081B29] text-white">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80"
          >
            <source src="https://cdn.coverr.co/videos/coverr-windmills-at-sunset-1560583111914?download=1080p" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,215,96,0.25),transparent_25%),linear-gradient(135deg,rgba(8,27,41,0.96),rgba(8,27,41,0.74),rgba(15,123,77,0.68))]" />
          <div className="absolute inset-0 opacity-60">
            <div className="absolute -left-16 top-28 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
            <motion.div
              animate={{ y: [0, -18, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
              className="absolute left-1/4 top-1/3 h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_24px_rgba(30,215,96,0.9)]"
            />
            <motion.div
              animate={{ y: [0, 22, 0], x: [0, 8, 0] }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
              className="absolute right-1/4 top-1/4 h-3 w-3 rounded-full bg-white/80 shadow-[0_0_32px_rgba(255,255,255,0.8)]"
            />
          </div>

          <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-16 pt-32 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                className="max-w-3xl"
              >
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur-md">
                  <Sparkles className="h-4 w-4 text-[#1ED760]" />
                  One Partner for Generation and Storage
                </div>
                <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
                  Engineering Pakistan&apos;s Industrial Energy Transition
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
                  Industrial Solar EPC and Battery Energy Storage Solutions for Manufacturing, Cold Storage, Oil &amp; Gas, Healthcare, and Commercial Industries.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full bg-[#1ED760] px-7 py-4 text-base font-semibold text-slate-950 shadow-xl shadow-emerald-500/20 transition hover:-translate-y-1"
                  >
                    Schedule Consultation
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-xl transition hover:bg-white/15"
                  >
                    View Projects
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="relative hidden min-h-[520px] lg:block"
              >
                <motion.div
                  animate={{ y: [0, -16, 0] }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
                  className="absolute left-8 top-16 w-56 rounded-[28px] border border-white/15 bg-white/10 p-5 shadow-2xl shadow-slate-950/30 backdrop-blur-xl"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-300">Battery Reserve</p>
                    <BatteryCharging className="h-5 w-5 text-emerald-300" />
                  </div>
                  <p className="text-4xl font-semibold">94%</p>
                  <div className="mt-4 h-2 rounded-full bg-white/10">
                    <motion.div
                      className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300"
                      animate={{ width: ['45%', '94%', '78%'] }}
                      transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
                    />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 18, 0] }}
                  transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
                  className="absolute right-0 top-28 w-64 rounded-[28px] border border-white/15 bg-slate-950/40 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-emerald-500/15 p-3 text-emerald-300">
                      <ChartColumnBig className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-300">Live Monitoring</p>
                      <p className="text-xl font-semibold">SolarSense™</p>
                    </div>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                    {['Yield', 'Load', 'Savings'].map((item, index) => (
                      <div key={item} className="rounded-2xl bg-white/5 px-3 py-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{item}</p>
                        <p className="mt-2 text-lg font-semibold">{['1.8', '0.9', '24'][index]}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  animate={{ x: [0, 16, 0] }}
                  transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
                  className="absolute bottom-10 left-12 w-72 rounded-[32px] border border-white/15 bg-white/10 p-6 backdrop-blur-xl"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-300">GridFlex™ Flow</p>
                    <CircleGauge className="h-5 w-5 text-cyan-300" />
                  </div>
                  <div className="relative h-28 overflow-hidden rounded-3xl bg-[#08111A]/70 p-4">
                    <motion.div
                      animate={{ x: ['-15%', '110%'] }}
                      transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
                      className="absolute top-1/2 h-1 w-28 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-emerald-300 to-transparent"
                    />
                    <div className="flex h-full items-center justify-between">
                      <div className="rounded-2xl bg-emerald-500/15 p-4">
                        <SunMedium className="h-6 w-6 text-emerald-300" />
                      </div>
                      <div className="flex-1 px-3">
                        <div className="h-px bg-gradient-to-r from-emerald-400/0 via-emerald-300 to-cyan-300/0" />
                      </div>
                      <div className="rounded-2xl bg-cyan-400/15 p-4">
                        <BatteryCharging className="h-6 w-6 text-cyan-300" />
                      </div>
                      <div className="flex-1 px-3">
                        <div className="h-px bg-gradient-to-r from-cyan-300/0 via-cyan-300 to-white/0" />
                      </div>
                      <div className="rounded-2xl bg-white/10 p-4">
                        <Factory className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {heroStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.08 }}
                  className="rounded-[28px] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl"
                >
                  <p className="text-3xl font-semibold tracking-[-0.04em] text-white">{stat.value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <motion.section
          id="about"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
        >
          <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative overflow-hidden rounded-[36px] border border-white/70 bg-white shadow-[0_30px_90px_rgba(8,27,41,0.08)]">
              <img
                src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1400&q=80"
                alt="Industrial solar installation on a manufacturing facility"
                className="h-full min-h-[520px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081B29]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-[28px] border border-white/20 bg-white/10 p-5 text-white backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.28em] text-emerald-200">Pakistan-Focused Execution</p>
                <p className="mt-2 text-2xl font-semibold">Bankable engineering for industrial generation and storage.</p>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="About Green Tech Power"
                title="One Partner for Generation and Storage"
                description="Green Tech Power Engineering Pvt Ltd Group helps Pakistan's industries transition toward reliable, sustainable, and cost-efficient energy solutions through Solar EPC and Industrial Battery Energy Storage Systems."
              />

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {featureCards.map((card) => {
                  const Icon = card.icon

                  return (
                    <motion.article
                      key={card.title}
                      whileHover={{ y: -6 }}
                      className="rounded-[28px] border border-emerald-100 bg-white/80 p-6 shadow-[0_20px_60px_rgba(8,27,41,0.06)] backdrop-blur"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#0F7B4D]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 text-xl font-semibold text-slate-950">{card.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{card.description}</p>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="industries"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="bg-white py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow="Industries We Power"
              title="Engineered for complex industrial energy demands"
              description="From textile lines and cold storage to hospitals and petroleum infrastructure, every solution is designed around load behavior, uptime, and long-term economics."
              align="center"
            />

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {industries.map((industry) => {
                const Icon = industry.icon

                return (
                  <motion.article
                    key={industry.title}
                    whileHover={{ y: -10 }}
                    className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-slate-950 shadow-[0_25px_80px_rgba(8,27,41,0.14)]"
                  >
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="h-96 w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081B29] via-[#081B29]/58 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-emerald-300 backdrop-blur-xl">
                        <Icon className="h-7 w-7" />
                      </div>
                      <h3 className="mt-5 text-2xl font-semibold text-white">{industry.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{industry.description}</p>
                      <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
                        Learn More
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="solutions"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
        >
          <SectionHeading
            eyebrow="Solutions & Services"
            title="Full-spectrum industrial renewable energy delivery"
            description="A complete EPC and energy infrastructure offering spanning engineering, supply, storage, controls, compliance, and lifecycle support."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon

              return (
                <motion.article
                  key={service.title}
                  whileHover={{ y: -8, scale: 1.01 }}
                  className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-7 shadow-[0_24px_70px_rgba(8,27,41,0.08)]"
                >
                  <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                    <div className="h-full w-full bg-[linear-gradient(135deg,rgba(15,123,77,0.06),rgba(30,215,96,0.12),rgba(8,27,41,0.02))]" />
                  </div>
                  <div className="absolute inset-px rounded-[29px] border border-transparent transition duration-500 group-hover:border-emerald-300/70" />
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F7B4D]/10 text-[#0F7B4D] shadow-inner shadow-emerald-100">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-slate-950">{service.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </motion.section>

        <motion.section
          id="technology"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="overflow-hidden bg-white py-24 text-slate-900"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow="Technology"
              title="Operational intelligence for generation and storage"
              description="Purpose-built digital layers that help industrial customers visualize performance, control energy events, and unlock better economics from every asset."
              align="center"
            />

            <div className="mt-16 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="grid gap-8">
                <div className="rounded-[34px] border border-slate-200 bg-[#F7F9FC] p-8 shadow-[0_24px_70px_rgba(8,27,41,0.08)]">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-emerald-500/10 p-4 text-[#0F7B4D]">
                      <BatteryCharging className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold">GridFlex™</h3>
                      <p className="mt-2 text-slate-600">
                        Industrial energy storage framework designed for peak shaving, backup power, and load management according to facility demand.
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-6">
                    <div className="flex flex-wrap items-center gap-4">
                      {[
                        { label: 'Peak Shaving', icon: CircleGauge },
                        { label: 'Backup Power', icon: ShieldCheck },
                        { label: 'Load Control', icon: Activity },
                      ].map((item) => {
                        const Icon = item.icon

                        return (
                          <div
                            key={item.label}
                            className="flex items-center gap-3 rounded-full border border-slate-200 bg-[#F7F9FC] px-4 py-2 text-sm text-slate-700"
                          >
                            <Icon className="h-4 w-4 text-[#0F7B4D]" />
                            {item.label}
                          </div>
                        )
                      })}
                    </div>

                    <div className="mt-8 grid gap-5 md:grid-cols-3">
                      {[
                        { label: 'Solar Input', value: '2.4 MW' },
                        { label: 'Battery Dispatch', value: '0.8 MW' },
                        { label: 'Critical Load', value: '1.6 MW' },
                      ].map((item) => (
                        <div key={item.label} className="rounded-[24px] border border-slate-200 bg-white p-5">
                          <p className="text-sm text-slate-400">{item.label}</p>
                          <p className="mt-3 text-2xl font-semibold text-slate-950">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[34px] border border-slate-200 bg-[#F7F9FC] p-8 shadow-[0_24px_70px_rgba(8,27,41,0.08)]">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-emerald-500/10 p-4 text-[#0F7B4D]">
                      <MonitorCog className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold">SolarSense™</h3>
                      <p className="mt-2 text-slate-600">
                        Remote monitoring platform delivering live visibility into generation, storage, performance analytics, and savings.
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-5 md:grid-cols-3">
                    {[
                      { label: 'Availability', value: '99.2%' },
                      { label: 'Savings Snapshot', value: 'PKR 4.2M' },
                      { label: 'Alert Response', value: '< 5 min' },
                    ].map((item) => (
                      <div key={item.label} className="rounded-[24px] border border-slate-200 bg-white p-5">
                        <p className="text-sm text-slate-400">{item.label}</p>
                        <p className="mt-3 text-2xl font-semibold text-slate-950">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative rounded-[36px] border border-slate-200 bg-white p-8 shadow-[0_30px_90px_rgba(8,27,41,0.10)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(30,215,96,0.14),transparent_40%)]" />
                <div className="relative">
                  <div className="mb-8 flex items-center justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-[#0F7B4D]">Live Energy Flow</p>
                      <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950">Industrial command visibility</h3>
                    </div>
                    <div className="rounded-full border border-slate-200 bg-[#F7F9FC] px-4 py-2 text-sm text-slate-700">
                      Real-time
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-slate-900/10 bg-[#08111A] p-6 text-white">
                    <div className="grid grid-cols-3 items-center gap-4">
                      {[
                        { title: 'Generation', icon: SunMedium, accent: 'text-emerald-300' },
                        { title: 'Storage', icon: BatteryCharging, accent: 'text-cyan-300' },
                        { title: 'Facility Load', icon: Factory, accent: 'text-white' },
                      ].map((item) => {
                        const Icon = item.icon

                        return (
                          <div key={item.title} className="text-center">
                            <div className="mx-auto flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-3xl bg-white/5">
                              <Icon className={`h-8 w-8 ${item.accent}`} />
                            </div>
                            <p className="mt-3 text-sm text-slate-300">{item.title}</p>
                          </div>
                        )
                      })}
                    </div>

                    <div className="relative mt-10 h-24">
                      <div className="absolute left-[16%] right-[16%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-emerald-300/0 via-emerald-300 to-cyan-300/0" />
                      {[0, 1, 2].map((dot) => (
                        <motion.div
                          key={dot}
                          className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(30,215,96,0.8)]"
                          style={{ left: `${20 + dot * 26}%` }}
                          animate={{ x: [0, 120, 0], opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 4 + dot, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
                        />
                      ))}
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      {[
                        { label: 'Battery State', value: 'Charging at 0.4 MW' },
                        { label: 'Load Management', value: 'Peak event reduced by 18%' },
                        { label: 'Grid Status', value: 'Stable export limit maintained' },
                        { label: 'Monitoring', value: 'Remote alerts synchronized' },
                      ].map((item) => (
                        <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
                          <p className="mt-2 text-sm text-slate-200">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="projects"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Industrial deployments built around performance and trust"
              description="Selected projects demonstrating sector experience across textile, healthcare, oil and gas, cold chain, and commercial environments."
            />
            <div className="flex flex-wrap gap-3">
              {filterOptions.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                    activeFilter === filter
                      ? 'bg-[#0F7B4D] text-white shadow-lg shadow-emerald-500/20'
                      : 'bg-white text-slate-600 shadow-sm hover:text-slate-950'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.title}
                  whileHover={{ y: -8 }}
                  className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(8,27,41,0.08)]"
                >
                  <img src={project.image} alt={project.title} className="h-72 w-full object-cover" />
                  <div className="p-7">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#0F7B4D]">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600">
                        {project.capacity}
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-slate-950">{project.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{project.overview}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-sm text-slate-500">
                      <span>{project.location}</span>
                      <span className="inline-flex items-center gap-2 font-semibold text-slate-950">
                        View Case
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="bg-white py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow="OEM Partners"
              title="Built for Bankability"
              description="A flexible ecosystem of global module and inverter partners selected to meet project economics, site conditions, and long-term asset confidence."
              align="center"
            />

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {partnerGroups.map((group, groupIndex) => (
                <div
                  key={group.title}
                  className="rounded-[34px] border border-slate-200 bg-[#081B29] p-8 text-white shadow-[0_28px_80px_rgba(8,27,41,0.18)]"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold">{group.title}</h3>
                    <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
                      Preferred Ecosystem
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {group.items.map((item, itemIndex) => (
                      <motion.div
                        key={item}
                        animate={{ y: [0, groupIndex % 2 === 0 ? -8 : 8, 0] }}
                        transition={{
                          duration: 5 + itemIndex * 0.3,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: 'easeInOut',
                        }}
                        className="rounded-[22px] border border-white/10 bg-white/[0.08] px-4 py-5 text-center text-sm font-semibold text-slate-300 grayscale transition hover:scale-[1.02] hover:border-emerald-300/40 hover:text-white hover:grayscale-0"
                      >
                        {item}
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="certifications"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
        >
          <SectionHeading
            eyebrow="Experience & Certifications"
            title="Credentials that reinforce execution confidence"
            description="A blend of project scale, regulatory alignment, and leadership depth built to support industrial procurement decisions."
            align="center"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric, index) => (
              <motion.article
                key={metric.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.03 }}
                whileHover={{ y: -5 }}
                className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(8,27,41,0.07)]"
              >
                <p className="text-3xl font-semibold tracking-[-0.04em] text-[#0F7B4D]">{metric.value}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{metric.label}</p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="bg-white py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="A premium partner model for industrial decarbonization"
              description="Commercial discipline, engineering depth, and technology-led delivery designed to make renewable energy adoption simpler and more dependable."
              align="center"
            />

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {differentiators.map((item) => {
                const Icon = item.icon

                return (
                  <motion.article
                    key={item.title}
                    whileHover={{ y: -7 }}
                    className="rounded-[30px] border border-slate-200 bg-[#F7F9FC] p-7 shadow-[0_18px_54px_rgba(8,27,41,0.05)]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#0F7B4D] shadow-sm">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-slate-950">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </motion.section>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="relative overflow-hidden bg-[#081B29] py-24 text-white"
        >
          <img
            src="https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1600&q=80"
            alt="Nighttime industrial facility with illuminated infrastructure"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(8,27,41,0.95),rgba(15,123,77,0.78))]" />
          <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Partner With Confidence</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Ready to Power Your Industry&apos;s Future?
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-200">
              Partner with Green Tech Power Engineering for industrial solar and energy storage solutions engineered for reliability, efficiency, and long-term savings.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-full bg-[#1ED760] px-7 py-4 text-base font-semibold text-slate-950 shadow-xl shadow-emerald-500/20 transition hover:-translate-y-1"
              >
                Schedule Consultation
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-xl transition hover:bg-white/15"
              >
                Request Proposal
              </a>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="contact"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
        >
          <div className="grid overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_30px_90px_rgba(8,27,41,0.08)] lg:grid-cols-[0.95fr_1.05fr]">
            <div className="bg-[#081B29] p-8 text-white sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Contact</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em]">Start the conversation.</h2>
              <p className="mt-5 text-base leading-8 text-slate-300">
                Tell us about your facility, your operating profile, and your goals. We&apos;ll shape the right mix of solar, storage, and engineering support.
              </p>

              <div className="mt-10 space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Headquarters</p>
                  <p className="mt-2 text-lg font-medium">Islamabad, Pakistan</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Service Regions</p>
                  <p className="mt-2 text-lg font-medium">Punjab, Sindh, KPK</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Contact Details</p>
                  <p className="mt-2 text-lg font-medium">+92 300 0000000</p>
                  <p className="text-lg font-medium text-slate-300">info@greentechpower.com.pk</p>
                </div>
              </div>

              <div className="mt-10 overflow-hidden rounded-[28px] border border-white/10">
                <iframe
                  title="Green Tech Power Engineering map"
                  src="https://www.google.com/maps?q=Islamabad%20Pakistan&z=11&output=embed"
                  className="h-80 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="p-8 sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  { label: 'Name', placeholder: 'Your full name', full: false },
                  { label: 'Company', placeholder: 'Company name', full: false },
                  { label: 'Industry', placeholder: 'Select your industry', full: false },
                  { label: 'Phone Number', placeholder: '+92', full: false },
                  { label: 'Email', placeholder: 'name@company.com', full: true },
                ].map((field) => (
                  <label key={field.label} className={field.full ? 'sm:col-span-2' : ''}>
                    <span className="mb-3 block text-sm font-semibold text-slate-700">{field.label}</span>
                    <input
                      type={field.label === 'Email' ? 'email' : 'text'}
                      placeholder={field.placeholder}
                      className="w-full rounded-2xl border border-slate-200 bg-[#F7F9FC] px-5 py-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#0F7B4D] focus:ring-4 focus:ring-emerald-100"
                    />
                  </label>
                ))}

                <label className="sm:col-span-2">
                  <span className="mb-3 block text-sm font-semibold text-slate-700">Project Requirements</span>
                  <textarea
                    rows={6}
                    placeholder="Tell us about your facility, load profile, target capacity, and storage requirements."
                    className="w-full rounded-2xl border border-slate-200 bg-[#F7F9FC] px-5 py-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#0F7B4D] focus:ring-4 focus:ring-emerald-100"
                  />
                </label>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  className="rounded-full bg-[#0F7B4D] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-1"
                >
                  Request Consultation
                </button>
                <button
                  type="button"
                  className="rounded-full border border-slate-200 bg-white px-7 py-4 text-base font-semibold text-slate-900 transition hover:border-slate-300"
                >
                  Submit Inquiry
                </button>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="bg-[#081B29] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.2fr_repeat(4,0.7fr)] lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#1ED760]">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Green Tech Power</p>
                <p className="text-xs text-slate-400">Engineering Pvt Ltd Group</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Green Tech Power Engineering Pvt Ltd Group — One Partner for Generation and Storage.
            </p>
          </div>

          {[
            { title: 'Company', items: ['About Us', 'Technology', 'Certifications'] },
            { title: 'Solutions', items: ['Solar EPC', 'Battery Storage', 'Monitoring'] },
            { title: 'Industries', items: ['Textile', 'Healthcare', 'Oil & Gas'] },
            { title: 'Projects', items: ['Featured Sites', 'Case Studies', 'In Progress'] },
          ].map((group) => (
            <div key={group.title}>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">{group.title}</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <p>Contact Information: Islamabad, Pakistan | info@greentechpower.com.pk | +92 300 0000000</p>
            <p>LinkedIn | Facebook | YouTube</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
