import { HeroSection } from "@/components/platform/hero-section";
import { CategoryCard } from "@/components/platform/category-card";
import { StatsCounter } from "@/components/platform/stats-counter";
import { Reveal } from "@/components/platform/reveal";
import { getCategoryCounts } from "@/lib/registry";
import Link from "next/link";

/* ── Inline SVG icons ──────────────────────── */
function CubeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

function LayoutIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="21" x2="9" y2="9" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

/* ── Page ───────────────────────────────────── */
export default function PlatformHomePage() {
  const counts = getCategoryCounts();

  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Categories */}
      <section className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal variant="fade-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--hui-fg)]">
              Explore the Library
            </h2>
            <p className="mt-4 text-lg text-[var(--hui-muted-fg)] max-w-2xl mx-auto">
              Pre-built, customizable UI pieces — from atomic components to full
              page templates.
            </p>
          </div>
          </Reveal>

          <Reveal variant="fade-up" delay={0.15}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <CategoryCard
              title="Components"
              description="Buttons, cards, badges, and other atomic building blocks."
              count={counts.component}
              href="/components"
              icon={<CubeIcon />}
              gradient="from-indigo-500 to-indigo-600"
            />
            <CategoryCard
              title="Sections"
              description="Hero areas, pricing tables, feature grids, and more."
              count={counts.section}
              href="/sections"
              icon={<LayoutIcon />}
              gradient="from-violet-500 to-violet-600"
            />
            <CategoryCard
              title="Pages"
              description="Complete page layouts ready to drop into your project."
              count={counts.page}
              href="/pages"
              icon={<FileIcon />}
              gradient="from-pink-500 to-pink-600"
            />
            <CategoryCard
              title="Templates"
              description="Multi-page starter kits for SaaS, portfolios, and more."
              count={counts.template}
              href="/templates"
              icon={<LayersIcon />}
              gradient="from-amber-500 to-amber-600"
            />
          </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Stats */}
      <section className="bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#ec4899] py-20 px-4 sm:px-6 text-white">
        <div className="max-w-5xl mx-auto">
          <StatsCounter
            items={[
              { value: counts.component, label: "Components", suffix: "+" },
              { value: counts.section, label: "Sections", suffix: "+" },
              { value: counts.page, label: "Pages", suffix: "+" },
              { value: counts.template, label: "Templates", suffix: "+" },
            ]}
          />
        </div>
      </section>

      {/* 4. Featured / CTA */}
      <section className="py-20 sm:py-28 px-4 sm:px-6">
        <Reveal variant="scale-in">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--hui-fg)]">
            Start Building with HUI
          </h2>
          <p className="mt-4 text-lg text-[var(--hui-muted-fg)] leading-relaxed">
            Copy-paste beautiful components into your project. Fully
            customizable, accessible, and built with React 19 and Tailwind CSS 4.
          </p>
          <div className="mt-8">
            <Link
              href="/components"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Get Started
            </Link>
          </div>
        </div>
        </Reveal>
      </section>
    </>
  );
}
