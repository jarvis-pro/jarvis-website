import { Photo } from "@/components/photo"
import {
  about,
  hero,
  nav,
  plans,
  portrait,
  pricingNotes,
  site,
  works,
} from "@/lib/site"

const mailto = `mailto:${site.email}?subject=${encodeURIComponent("拍摄咨询")}`

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-foreground focus:px-3 focus:py-2 focus:text-sm focus:text-background"
      >
        跳到正文
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Pricing />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}

function Container({
  className = "",
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 md:px-10 ${className}`}>
      {children}
    </div>
  )
}

function Eyebrow({ index, children }: { index: string; children: string }) {
  return (
    <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-muted-foreground uppercase">
      {index} — {children}
    </p>
  )
}

function SectionHeading({
  index,
  label,
  title,
  id,
}: {
  index: string
  label: string
  title: string
  id: string
}) {
  return (
    <div className="flex flex-col gap-4 border-t pt-6 md:flex-row md:items-baseline md:justify-between">
      <Eyebrow index={index}>{label}</Eyebrow>
      <h2
        id={id}
        className="font-heading text-3xl font-normal tracking-tight md:text-4xl"
      >
        {title}
      </h2>
    </div>
  )
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="font-heading text-xl tracking-wide whitespace-nowrap min-[360px]:text-2xl"
          aria-label={`${site.name}，回到顶部`}
        >
          {site.name}
        </a>
        <nav aria-label="主导航">
          <ul className="flex items-center gap-5 text-sm md:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="border-b border-foreground pb-0.5 text-foreground"
              >
                联系
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-16 md:pt-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow index="Photography">{site.location}</Eyebrow>
            <h1
              id="hero-title"
              className="mt-6 font-heading text-[2.125rem] leading-[1.1] font-normal tracking-tight sm:text-5xl md:text-7xl"
            >
              用安静的方式，
              <br />
              拍下真实的人与光。
            </h1>
          </div>
          <div className="text-sm leading-relaxed text-muted-foreground md:col-span-4 md:pb-2">
            <p>人像、纪实、街头与风景。以自然光为主，少摆拍，多等待。</p>
            <a
              href={mailto}
              className="mt-4 inline-block text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
            >
              {site.email}
            </a>
          </div>
        </div>
        <Photo
          slot={hero}
          sizes="(min-width: 1152px) 1072px, 100vw"
          priority
          className="mt-14 md:mt-20"
        />
      </Container>
    </section>
  )
}

function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-20 pt-28 md:pt-40"
    >
      <Container>
        <SectionHeading
          index="01"
          label="Selected Work"
          title="作品"
          id="work-title"
        />
        <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:mt-20 md:grid-cols-12 md:gap-y-20">
          {works.map((work) => (
            <li key={work.id} className={work.layout}>
              <figure>
                <Photo slot={work} sizes="(min-width: 768px) 60vw, 100vw" />
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm">
                  <span>{work.title}</span>
                  <span className="font-mono text-[0.6875rem] tracking-wider text-muted-foreground">
                    {work.place} · {work.year}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 pt-28 md:pt-40"
    >
      <Container>
        <SectionHeading
          index="02"
          label="About"
          title="关于我"
          id="about-title"
        />
        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-6">
          <Photo
            slot={portrait}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="md:col-span-5"
          />
          <div className="md:col-span-6 md:col-start-7">
            <div className="space-y-5 text-base leading-[1.9]">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="mt-12">
              {about.subjects.map((s) => (
                <div
                  key={s.name}
                  className="grid grid-cols-[5rem_1fr] border-t py-4 text-sm last:border-b"
                >
                  <dt className="font-heading text-lg">{s.name}</dt>
                  <dd className="self-center text-muted-foreground">
                    {s.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="scroll-mt-20 pt-28 md:pt-40"
    >
      <Container>
        <SectionHeading
          index="03"
          label="Pricing"
          title="收费标准"
          id="pricing-title"
        />
        <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
          以下为常见拍摄的起步价格，最终费用会根据时长、地点和用途确定。不确定选哪一项，直接写信说说你的想法。
        </p>
        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6">
          {plans.map((plan) => (
            <li key={plan.name} className="flex flex-col border-t pt-6">
              <h3 className="font-heading text-2xl">{plan.name}</h3>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-heading text-5xl tracking-tight">
                  {plan.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {plan.unit}
                </span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {plan.summary}
              </p>
              <ul className="mt-6 text-sm">
                {plan.includes.map((item) => (
                  <li
                    key={item}
                    className="border-t border-border/70 py-2.5 last:border-b"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <ul className="mt-12 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
          {pricingNotes.map((note) => (
            <li key={note}>· {note}</li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 pt-28 pb-28 md:pt-40 md:pb-40"
    >
      <Container>
        <div className="border-t pt-6">
          <Eyebrow index="04">Contact</Eyebrow>
        </div>
        <h2
          id="contact-title"
          className="mt-14 font-heading text-3xl font-normal tracking-tight md:mt-20 md:text-5xl"
        >
          有拍摄计划？写信给我。
        </h2>
        <a
          href={mailto}
          className="mt-8 inline-block font-heading text-[clamp(1.75rem,7vw,5.5rem)] leading-tight break-all underline decoration-1 underline-offset-[0.18em] transition-opacity hover:opacity-70"
        >
          {site.email}
        </a>
        <div className="mt-14 grid gap-8 text-sm md:grid-cols-12">
          <p className="text-muted-foreground md:col-span-4">
            {site.responseTime}
            <br />
            {site.location}
          </p>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-muted-foreground">来信时可以附上：</p>
            <p className="mt-2 leading-relaxed">
              拍摄类型 · 日期与城市 · 人数 · 用途 · 大致预算
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="border-t">
      <Container className="flex h-20 items-center justify-between font-mono text-[0.6875rem] tracking-wider text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <a href="#top" className="transition-colors hover:text-foreground">
          回到顶部 ↑
        </a>
      </Container>
    </footer>
  )
}
