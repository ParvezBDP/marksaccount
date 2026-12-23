import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calculator, CheckCircle2, Quote, Sparkles, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { CONTACT, FAQS, HOME_FOOTER_SERVICES, TESTIMONIALS } from "@/lib/site-data";
import { calculateEmi } from "@/lib/emi-calculator";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/marks-logo.asset.json";
import qrAsset from "@/assets/whatsapp-qr.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MARKS Accounting & Taxation — Trusted Financial Partners" },
      { name: "description", content: "Premium accounting, GST, income tax and compliance services for businesses across India. Based in Goalpara, Assam." },
      { property: "og:title", content: "MARKS Accounting & Taxation" },
      { property: "og:description", content: "GST, Income Tax, Bookkeeping, TDS, IEC and project reports — handled end-to-end." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <EMICalculator />
      <Approach />
      <Testimonials />
      <QRBlock />
      <FAQ />
      <CTABlock />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <HeroInner />
  );
}

const HERO_WORDS: { text: string; accent?: boolean; breakAfter?: boolean }[] = [
  { text: "Precision" },
  { text: "in" },
  { text: "numbers.", breakAfter: true },
  { text: "Confidence", accent: true },
  { text: "in" },
  { text: "compliance." },
];

function TypewriterHeading() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "erasing">("typing");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (count < HERO_WORDS.length) {
        timer = setTimeout(() => setCount((c) => c + 1), 260);
      } else {
        timer = setTimeout(() => setPhase("pausing"), 0);
      }
    } else if (phase === "pausing") {
      timer = setTimeout(() => setPhase("erasing"), 2000);
    } else {
      if (count > 0) {
        timer = setTimeout(() => setCount((c) => c - 1), 140);
      } else {
        timer = setTimeout(() => setPhase("typing"), 300);
      }
    }
    return () => clearTimeout(timer);
  }, [count, phase]);

  return (
    <>
      {HERO_WORDS.slice(0, count).map((w, i) => (
        <span key={i} className={w.accent ? "text-accent" : undefined}>
          {w.text}
          {w.breakAfter ? <br /> : i < count - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

function HeroInner() {
  return (
    <section className="relative overflow-hidden bg-beige">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(var(--brown-deep) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-accent/15 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-20 md:grid-cols-12 md:gap-14 md:py-32">
        <div className="min-w-0 md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Where numbers meet trust
          </div>
          <h1
            className="mt-6 font-display text-[2rem] leading-[1.08] text-foreground sm:text-5xl md:text-6xl lg:text-7xl min-h-[2.4em] sm:min-h-[2.2em]"
            style={{ hyphens: "none", overflowWrap: "normal", wordBreak: "normal" }}
          >
            <TypewriterHeading />
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-7 sm:text-lg">
            MARKS Accounting & Taxation is a full-service consulting firm helping entrepreneurs, SMEs and enterprises stay compliant, optimise tax and grow with clarity.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/services" className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
              Explore services <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-muted">
              Book a consultation
            </Link>
          </div>
          <div className="mt-5 grid max-w-xl gap-3 sm:grid-cols-3">
            {[
              { label: "I need GST registration or returns", slug: "gst-registration-returns" },
              { label: "I got a tax notice" },
              { label: "I need a bank loan / project report", slug: "project-report" },
            ].map((path) => {
              const cardContent = (
                <>
                  <span>{path.label}</span>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </>
              );
              const className = "group flex min-h-20 items-start justify-between gap-2 rounded-md border border-border bg-background p-4 text-sm font-medium text-foreground transition-colors hover:bg-muted";

              return path.slug ? (
                <Link key={path.label} to="/services/$slug" params={{ slug: path.slug }} className={className}>
                  {cardContent}
                </Link>
              ) : (
                <Link key={path.label} to="/contact" className={className}>
                  {cardContent}
                </Link>
              );
            })}
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { n: "200+", l: "Clients served" },
              { n: "100%", l: "Compliance focus" },
              { n: "10+", l: "Years in practice" },
              { n: "5.0", l: "Client rating", star: true },
            ].map((s) => (
              <div key={s.l}>
                <div className="flex items-center gap-1.5 font-display text-3xl text-foreground">
                  {s.star && <Star className="h-5 w-5 fill-current text-accent" />}
                  {s.n}
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid max-w-xl gap-3 border-t border-border pt-5 sm:grid-cols-3">
            <div className="text-xs uppercase tracking-[0.22em] text-accent sm:col-span-3">Why MARKS</div>
            {["Dedicated point of contact", "Reply within the hour on WhatsApp", "Onboarding within 48 hours"].map((point) => (
              <div key={point} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative md:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-xs rounded-3xl border border-border bg-background p-6 shadow-[var(--shadow-luxe)] sm:max-w-md sm:p-8">
            <img src={logoAsset.url} alt="MARKS Accounting & Taxation logo" className="h-full w-full object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = ["GST", "Income Tax", "TDS / TCS", "ROC / MCA", "DGFT", "TRACES"];
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-4 px-6 py-6 text-xs uppercase tracking-[0.22em] text-muted-foreground">
        <span className="text-foreground/80">Compliance expertise across</span>
        {items.map((i) => <span key={i}>{i}</span>)}
      </div>
    </section>
  );
}

function ServicesGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = HOME_FOOTER_SERVICES[activeIndex];
  const serviceCount = HOME_FOOTER_SERVICES.length;

  if (!activeService || serviceCount === 0) return null;

  const moveTo = (index: number) => {
    setActiveIndex((index + serviceCount) % serviceCount);
  };

  return (
    <section id="services" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-accent">What we do</div>
            <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-foreground md:text-5xl">Every service your business needs — under one roof</h2>
          </div>
          <Link to="/services" className="text-sm font-medium text-foreground underline-offset-4 hover:underline">All services →</Link>
        </div>
        <div className="mt-10 sm:mt-14">
          <div className="relative mx-auto h-[280px] w-full max-w-5xl overflow-hidden sm:h-[390px]" aria-label="Service flash cards">
            {HOME_FOOTER_SERVICES.map((service, index) => {
              const distance = (index - activeIndex + serviceCount) % serviceCount;
              const offset = distance > serviceCount / 2 ? distance - serviceCount : distance;
              if (Math.abs(offset) > 2) return null;

              const positionClass = offset === 0
                ? "left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
                : offset === -1
                  ? "left-[calc(50%_-_130px)] top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 -rotate-6 scale-90 sm:left-[calc(50%_-_235px)]"
                  : offset === 1
                    ? "left-[calc(50%_+_130px)] top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rotate-6 scale-90 sm:left-[calc(50%_+_235px)]"
                    : offset === -2
                      ? "left-[calc(50%_-_220px)] top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 -rotate-12 scale-[0.78] opacity-70 sm:left-[calc(50%_-_390px)]"
                      : "left-[calc(50%_+_220px)] top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rotate-12 scale-[0.78] opacity-70 sm:left-[calc(50%_+_390px)]";
              const isActive = offset === 0;

              return (
                <Button
                  key={service.slug}
                  type="button"
                  variant={isActive ? "default" : "outline"}
                  aria-label={`Select ${service.title}`}
                  aria-pressed={isActive}
                  onClick={() => moveTo(index)}
                  className={`absolute flex h-[232px] w-[min(70vw,350px)] flex-col items-stretch justify-between whitespace-normal rounded-xl border border-border p-5 text-left shadow-[var(--shadow-card)] transition-[transform,opacity,background-color] duration-500 sm:h-[320px] sm:p-8 ${positionClass} ${isActive ? "bg-primary text-primary-foreground" : "bg-beige text-foreground hover:bg-secondary"}`}
                >
                  <div className="flex w-full items-center justify-between text-[10px] uppercase tracking-[0.18em] opacity-75 sm:text-xs">
                    <span>MARKS · SERVICE</span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div aria-hidden="true" className="relative flex flex-1 items-center justify-center">
                    <div className="absolute h-32 w-32 rounded-full border border-accent/20 sm:h-44 sm:w-44" />
                    <div className="absolute h-24 w-24 rounded-full border border-current/10 sm:h-36 sm:w-36" />
                    <div className="absolute h-20 w-20 rotate-[-12deg] rounded-[26px] bg-accent/20 sm:h-28 sm:w-28 sm:rounded-[32px]" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] border border-accent/35 bg-background/70 shadow-[var(--shadow-card)] sm:h-24 sm:w-24 sm:rounded-[28px]">
                      <div className="absolute inset-2 rounded-[18px] border border-accent/20 sm:rounded-[22px]" />
                      <ServiceIcon
                        name={service.icon}
                        className="relative text-accent"
                        style={{ width: "clamp(3.5rem, 7.5vw, 4.5rem)", height: "clamp(3.5rem, 7.5vw, 4.5rem)" }}
                      />
                    </div>
                    <Sparkles className="absolute right-[calc(50%-4.5rem)] top-[calc(50%-3.75rem)] h-5 w-5 text-accent/80 sm:h-6 sm:w-6" />
                  </div>
                  <div className="flex w-full items-center justify-between gap-3 border-t border-current/20 pt-4">
                    <span className="text-left text-sm font-medium leading-snug sm:text-base">{service.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </div>
                </Button>
              );
            })}
          </div>

          <div className="mx-auto mt-2 max-w-2xl text-center" aria-live="polite" aria-atomic="true">
            <h3 className="font-display text-2xl text-foreground sm:text-3xl">{activeService.title}</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{activeService.summary}</p>
            <Link
              to="/services/$slug"
              params={{ slug: activeService.slug }}
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-foreground underline-offset-4 hover:underline"
            >
              Learn more <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-4" aria-label="Choose a service">
            <Button type="button" variant="outline" size="icon" aria-label="Previous service" onClick={() => moveTo(activeIndex - 1)} className="h-8 w-8 shrink-0 sm:h-10 sm:w-10">
              <ArrowLeft />
            </Button>
            <div className="flex min-w-0 items-center gap-0 sm:gap-1" role="group" aria-label="Service cards">
              {HOME_FOOTER_SERVICES.map((service, index) => (
                <Button
                  key={service.slug}
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Show ${service.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => moveTo(index)}
                  className="h-4 w-4 shrink-0 rounded-full p-0 sm:h-7 sm:w-7"
                >
                  <span className={`h-2 w-2 rounded-full transition-all ${index === activeIndex ? "w-5 bg-accent" : "bg-border hover:bg-accent"}`} />
                </Button>
              ))}
            </div>
            <Button type="button" variant="outline" size="icon" aria-label="Next service" onClick={() => moveTo(activeIndex + 1)} className="h-8 w-8 shrink-0 sm:h-10 sm:w-10">
              <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState("2500000");
  const [annualRate, setAnnualRate] = useState("8.5");
  const [years, setYears] = useState("3");
  const [months, setMonths] = useState("5");

  const principal = Math.max(0, Number(loanAmount) || 0);
  const rate = Math.max(0, Number(annualRate) || 0);
  const tenureMonths = Math.max(0, Number(years) || 0) * 12 + Math.max(0, Number(months) || 0);
  const { monthlyEmi, totalPayment, totalInterest } = calculateEmi(principal, rate, tenureMonths);
  const formatRupees = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  const chartData = [
    { name: "Principal amount", value: principal },
    { name: "Interest amount", value: totalInterest },
  ];

  return (
    <section className="bg-beige py-20 sm:py-24 md:py-28" aria-labelledby="emi-heading">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent">
              <Calculator className="h-4 w-4" /> Plan with clarity
            </div>
            <h2 id="emi-heading" className="mt-3 font-display text-4xl leading-tight text-foreground sm:text-5xl">
              Know your numbers before you borrow.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Adjust the loan details to see your estimated monthly payment and total interest.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-xl border border-border bg-background md:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 sm:p-9 md:p-11">
            <div className="mb-7 flex items-center justify-between border-b border-border pb-4">
              <h3 className="font-display text-xl text-foreground">Loan details</h3>
              <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">INR · India</span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-medium text-foreground">Loan amount</span>
                <span className="flex h-12 items-center rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
                  <span className="pl-4 text-sm text-muted-foreground">₹</span>
                  <input
                    aria-label="Loan amount in rupees"
                    className="h-full min-w-0 flex-1 bg-transparent px-3 text-base text-foreground outline-none"
                    type="number"
                    min="0"
                    step="10000"
                    value={loanAmount}
                    onChange={(event) => setLoanAmount(event.target.value)}
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-foreground">Rate of interest</span>
                <span className="flex h-12 items-center rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
                  <input
                    aria-label="Annual interest rate in percent"
                    className="h-full min-w-0 flex-1 bg-transparent px-4 text-base text-foreground outline-none"
                    type="number"
                    min="0"
                    step="0.1"
                    value={annualRate}
                    onChange={(event) => setAnnualRate(event.target.value)}
                  />
                  <span className="pr-4 text-sm text-muted-foreground">% p.a.</span>
                </span>
              </label>

              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-medium text-foreground">Loan tenure</legend>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex h-12 min-w-0 items-center rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
                    <input
                      aria-label="Loan tenure in years"
                      className="h-full min-w-0 w-full bg-transparent px-3 text-base text-foreground outline-none"
                      type="number"
                      min="0"
                      step="1"
                      value={years}
                      onChange={(event) => setYears(event.target.value)}
                    />
                    <span className="pr-3 text-sm text-muted-foreground">Yr</span>
                  </label>
                  <label className="flex h-12 min-w-0 items-center rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
                    <input
                      aria-label="Additional loan tenure in months"
                      className="h-full min-w-0 w-full bg-transparent px-3 text-base text-foreground outline-none"
                      type="number"
                      min="0"
                      step="1"
                      value={months}
                      onChange={(event) => setMonths(event.target.value)}
                    />
                    <span className="pr-3 text-sm text-muted-foreground">Mo</span>
                  </label>
                </div>
              </fieldset>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              Estimates use a fixed monthly rate; lender terms may vary.
            </div>
          </div>

          <div className="flex flex-col justify-between bg-brown-deep p-6 text-background sm:p-9 md:p-11">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-background/70">Estimated monthly EMI</div>
              <div className="mt-2 font-display text-4xl leading-tight text-background sm:text-5xl" aria-live="polite">
                {tenureMonths > 0 ? formatRupees(monthlyEmi) : "—"}
              </div>
              <div className="mt-2 text-sm text-background/70">
                {tenureMonths > 0 ? `${tenureMonths} monthly payments` : "Enter a tenure to view your estimate"}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-4">
              <div className="relative mx-auto h-52 w-full max-w-[240px] min-w-0 sm:h-60 sm:max-w-none" role="img" aria-label="Pie chart comparing principal and interest amounts">
                {tenureMonths > 0 && principal > 0 ? (
                  <>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={chartData} dataKey="value" nameKey="name" innerRadius="66%" outerRadius="91%" paddingAngle={2} stroke="none">
                          <Cell fill="var(--emi-principal)" />
                          <Cell fill="var(--emi-interest)" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-[10px] uppercase tracking-[0.12em] text-background/65">Total repayment</span>
                      <span className="mt-1 text-sm font-semibold text-background">{formatRupees(totalPayment)}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center text-center text-xs text-background/70">Your breakdown will appear here</div>
                )}
              </div>

              <div className="min-w-0 space-y-4 text-center sm:text-left">
                <div>
                  <div className="flex items-center justify-center gap-2 text-xs text-background/75 sm:justify-start">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emi-principal" /> Principal
                  </div>
                  <div className="mt-1 break-words text-sm font-medium text-background">{formatRupees(principal)}</div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-2 text-xs text-background/75 sm:justify-start">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emi-interest" /> Interest
                  </div>
                  <div className="mt-1 break-words text-sm font-medium text-background">{formatRupees(totalInterest)}</div>
                </div>
              </div>
            </div>
            <div className="mt-6 border-t border-background/15 pt-5">
              <p className="text-sm text-background/75">Need a project report or CMA data for this loan?</p>
              <Link
                to="/services/$slug"
                params={{ slug: "project-report" }}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-background/90"
              >
                Get it prepared <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  const steps = [
    ["Discover", "We understand your business, books and pain points in a focused discovery call."],
    ["Design", "A tailored compliance & accounting roadmap with clear timelines and deliverables."],
    ["Deliver", "Execution by a dedicated team, monthly MIS and proactive advisory."],
  ];
  return (
    <section className="bg-beige py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="text-xs uppercase tracking-[0.22em] text-accent">Our approach</div>
          <h2 className="mt-3 font-display text-4xl leading-tight text-foreground md:text-5xl">How we work — no surprises, no delays</h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">We combine disciplined methodology with dedicated attention — so every client gets senior-level expertise and clear, predictable outcomes.</p>
        </div>
        <div className="md:col-span-7">
          <ol className="space-y-px overflow-hidden rounded-2xl border border-border bg-border">
            {steps.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[auto_1fr] items-start gap-6 bg-background p-8">
                <div className="font-display text-3xl text-accent">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <div className="font-display text-xl text-foreground">{t}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="bg-background py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-accent">Clients</div>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <h2 className="max-w-3xl font-display text-4xl leading-tight text-foreground md:text-5xl">Real words from real clients</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
              <Star className="h-4 w-4 fill-current" />
              5.0 rated
            </span>
          </div>
        </div>
      </div>
      <div className="mt-14 relative overflow-hidden">
        <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused]">
          {doubled.map((t, i) => (
            <figure key={`${t.name}-${i}`} className="w-[340px] md:w-[420px] flex-shrink-0 flex flex-col rounded-2xl border border-border bg-background p-7 shadow-[var(--shadow-card)]">
              <Quote className="h-6 w-6 text-accent" />
              <div className="mt-3 flex items-center gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, si) => (<Star key={si} className="h-4 w-4 fill-current" />))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">"{t.quote}"</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="text-sm font-semibold text-foreground">{t.name}</div>
                {t.company && <div className="text-xs text-muted-foreground">{t.company}</div>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function QRBlock() {
  return (
    <section className="bg-beige-deep py-24 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:grid-cols-1 md:grid-cols-2">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-accent">We're one message away</div>
          <h2 className="mt-3 font-display text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">Prefer texting? So do we.</h2>
          <p className="mt-5 max-w-md text-base text-muted-foreground">Scan. Chat. Get answers — usually within the hour. We reply fast. No bots, no delays.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white hover:opacity-90 md:hidden">Chat on WhatsApp</a>
            <a href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-muted">Call {CONTACT.phones[0]}</a>
            <a href={`tel:${CONTACT.phones[1].replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-muted">Call {CONTACT.phones[1]}</a>
          </div>
        </div>
        <div className="hidden justify-center md:flex md:justify-end">
          <div className="rounded-3xl border border-border bg-background p-6 shadow-[var(--shadow-luxe)]">
            <img src={qrAsset.url} alt="Scan to chat on WhatsApp" className="h-52 w-52 object-contain sm:h-64 sm:w-64" />
            <div className="mt-3 text-center text-xs uppercase tracking-[0.18em] text-muted-foreground">Scan with your camera</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-[0.22em] text-accent">FAQ</div>
          <h2 className="mt-3 font-display text-4xl leading-tight text-foreground md:text-5xl">Things our clients asked before saying yes</h2>
          <p className="mt-5 text-muted-foreground">Can't find what you're looking for? <Link to="/contact" className="text-foreground underline-offset-4 hover:underline">Reach out →</Link></p>
        </div>
        <div className="md:col-span-8">
          <div className="divide-y divide-border border-y border-border">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                  <span className="font-display text-lg text-foreground">{f.q}</span>
                  <span className="mt-1 text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 pr-12 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTABlock() {
  return (
    <section className="bg-brown-deep py-20 text-background">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-3xl leading-tight md:text-4xl">Your books deserve better. Let's fix that.</h2>
          <p className="mt-3 max-w-xl text-background/70">20 minutes. We'll tell you exactly what you need.</p>
        </div>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-background/90">
          <CheckCircle2 className="h-4 w-4" /> Book a consultation
        </Link>
      </div>
    </section>
  );
}
