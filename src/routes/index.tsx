import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight, Droplets, Cog, Layers, Link2, Drill, Wrench, ShieldCheck, Shield, Menu, X, Check, ChevronDown, MapPin,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import { Chatbot } from "@/components/Chatbot";

const TITLE = "Onas Négoce — Lubrifiants industriels & produits techniques à Casablanca";
const DESC = "Distributeur B2B à Casablanca de lubrifiants industriels, huiles, graisses, silicones, mastics et colles industrielles. Demandez votre devis.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Produits", "#produits"],
  ["Applications", "#applications"],
  ["À propos", "#apropos"],
  ["FAQ", "#faq"],
];

const products = [
  { icon: Droplets, title: "Lubrifiants industriels", desc: "Lubrifiants industriels et lubrifiants spéciaux pour vos équipements et besoins professionnels." },
  { icon: Cog, title: "Huiles & graisses", desc: "Huiles et graisses industrielles, dont huiles de perçage et de coupe." },
  { icon: Layers, title: "Silicones & mastics", desc: "Silicones et mastics pour vos travaux d'étanchéité professionnels." },
  { icon: Link2, title: "Colles industrielles", desc: "Colles industrielles pour vos opérations d'assemblage et de collage." },
];

const apps = [
  { icon: Droplets, t: "Lubrification" },
  { icon: Drill, t: "Perçage & coupe" },
  { icon: Wrench, t: "Maintenance" },
  { icon: Layers, t: "Étanchéité" },
  { icon: Link2, t: "Collage" },
  { icon: Shield, t: "Protection / entretien" },
];

const faqs = [
  ["Quels produits distribuez-vous ?", "Onas Négoce distribue des lubrifiants industriels, lubrifiants spéciaux, huiles et graisses industrielles, huiles de perçage et de coupe, colles industrielles, silicones et mastics."],
  ["Êtes-vous fabricant ?", "Non. Onas Négoce est un distributeur de produits techniques destinés aux professionnels."],
  ["Où êtes-vous situés ?", "Onas Négoce est basée à Casablanca, au Maroc."],
  ["Comment obtenir un devis ?", "Remplissez le formulaire de demande de devis en précisant le produit recherché et votre besoin. Nous revenons vers vous avec une réponse adaptée."],
  ["Je ne trouve pas le produit dont j'ai besoin, que faire ?", "Décrivez simplement votre besoin dans le formulaire : nous vous indiquerons si une solution correspondante est disponible."],
];

function Index() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-border bg-ink/85 text-ink-foreground backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-sm font-extrabold text-accent-foreground">O</span>
            <span className="text-lg font-extrabold tracking-tight">ONAS <span className="font-medium text-ink-muted">NÉGOCE</span></span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="text-sm text-ink-muted transition hover:text-ink-foreground">{l}</a>)}
          </nav>
          <a href="#devis" className="hidden rounded-md bg-accent px-4 py-2 text-sm font-bold text-accent-foreground transition hover:brightness-110 md:inline-flex">Demander un devis</a>
          <button className="md:hidden" aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
        {menu && (
          <div className="flex flex-col gap-4 border-t border-ink-border px-5 py-5 md:hidden">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setMenu(false)} className="text-ink-muted">{l}</a>)}
            <a href="#devis" onClick={() => setMenu(false)} className="rounded-md bg-accent px-4 py-2 text-center font-bold text-accent-foreground">Demander un devis</a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-ink text-ink-foreground">
        <img src={hero} alt="Engrenages industriels lubrifiés" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
        <div className="absolute inset-0 grid-lines opacity-30" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pt-24 pb-16">
          <div className="max-w-2xl animate-rise">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink-border px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
              <MapPin className="h-3.5 w-3.5" /> Distributeur B2B · Casablanca
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Lubrifiants industriels & produits techniques <span className="text-accent">pour les professionnels</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-muted">
              Onas Négoce distribue des lubrifiants, huiles, graisses, silicones et mastics destinés aux besoins professionnels et industriels.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#devis" className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 font-bold text-accent-foreground transition hover:brightness-110">
                Demander un devis <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a href="#produits" className="inline-flex items-center rounded-md border border-ink-border px-6 py-3.5 font-semibold transition hover:bg-ink-foreground/10">
                Voir nos produits
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Produits */}
      <section id="produits" className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead kicker="Nos produits" title="Une gamme technique pour vos besoins professionnels" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(({ icon: I, title, desc }, i) => (
            <div key={title} className="group relative flex flex-col rounded-xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:shadow-card">
              <span className="absolute right-6 top-6 text-xs font-bold text-muted-foreground">0{i + 1}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-accent"><I className="h-6 w-6" /></span>
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <a href="#devis" className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-primary group-hover:text-accent">
                Demander un devis <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Applications */}
      <section id="applications" className="relative overflow-hidden bg-ink py-24 text-ink-foreground">
        <div className="absolute inset-0 grid-lines opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5">
          <SectionHead dark kicker="Applications" title="Des produits pour chaque besoin technique" />
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink-border bg-ink-border md:grid-cols-3">
            {apps.map(({ icon: I, t }) => (
              <div key={t} className="group flex flex-col gap-4 bg-ink p-8 transition hover:bg-primary">
                <I className="h-7 w-7 text-accent transition group-hover:scale-110" />
                <span className="text-lg font-bold">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Réassurance */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [ShieldCheck, "Distributeur dédié aux professionnels", "Une offre orientée vers les besoins professionnels et industriels."],
            [MapPin, "Basé à Casablanca", "Une entreprise marocaine, interlocuteur local pour vos demandes."],
            [Layers, "Une gamme complète", "Lubrification, étanchéité et collage : plusieurs familles de produits techniques chez un même distributeur."],
          ].map(([I, t, d]) => {
            const Icon = I as typeof ShieldCheck;
            return (
              <div key={t as string} className="flex gap-4 rounded-xl bg-muted p-6">
                <Icon className="h-6 w-6 shrink-0 text-accent" />
                <div><h3 className="font-bold">{t as string}</h3><p className="mt-1 text-sm text-muted-foreground">{d as string}</p></div>
              </div>
            );
          })}
        </div>
      </section>

      {/* À propos */}
      <section id="apropos" className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 lg:grid-cols-2">
        <div className="relative">
          <img src={about} alt="Application d'un mastic sur une pièce industrielle" loading="lazy" width={1200} height={912} className="aspect-[4/3] w-full rounded-xl object-cover shadow-card" />
          <div className="absolute -bottom-5 -right-3 hidden rounded-lg bg-accent px-5 py-4 font-extrabold text-accent-foreground sm:block">Casablanca · Maroc</div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-accent">À propos</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Onas Négoce, distributeur de produits techniques</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Basée à Casablanca, Onas Négoce est une entreprise marocaine spécialisée dans la distribution de produits techniques pour les professionnels.
          </p>
          <ul className="mt-6 space-y-3">
            {["Lubrifiants industriels et lubrifiants spéciaux", "Huiles et graisses industrielles", "Huiles de perçage et de coupe", "Colles industrielles, silicones et mastics"].map((x) => (
              <li key={x} className="flex items-center gap-3 font-medium"><Check className="h-5 w-5 text-accent" />{x}</li>
            ))}
          </ul>
          <a href="#devis" className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:brightness-125">
            Contacter Onas Négoce <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <QuoteForm />

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
        <SectionHead kicker="FAQ" title="Questions fréquentes" />
        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
                {q}<ChevronDown className="h-5 w-5 text-muted-foreground transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="px-5 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-ink px-8 py-16 text-center text-ink-foreground">
          <div className="absolute inset-0 grid-lines opacity-40" />
          <div className="relative">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Un besoin en produits techniques ?</h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-muted">Décrivez-nous votre besoin, nous revenons vers vous avec une réponse adaptée.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#devis" className="rounded-md bg-accent px-6 py-3.5 font-bold text-accent-foreground hover:brightness-110">Demander un devis</a>
              <a href="#devis" className="rounded-md border border-ink-border px-6 py-3.5 font-semibold hover:bg-ink-foreground/10">Demander des informations</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-ink-muted">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
          <div>
            <p className="text-lg font-extrabold text-ink-foreground">ONAS NÉGOCE</p>
            <p className="mt-3 text-sm">Distribution de lubrifiants industriels et produits techniques pour les professionnels.</p>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-bold text-ink-foreground">Coordonnées</p>
            <p>Casablanca, Maroc</p>
            <p>Téléphone : à compléter</p>
            <p>Email : à compléter</p>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-bold text-ink-foreground">Navigation</p>
            {nav.map(([l, h]) => <a key={h} href={h} className="block py-0.5 hover:text-ink-foreground">{l}</a>)}
          </div>
        </div>
        <div className="border-t border-ink-border py-5 text-center text-xs">© {new Date().getFullYear()} Onas Négoce. Tous droits réservés.</div>
      </footer>

      <Chatbot />
    </div>
  );
}

function SectionHead({ kicker, title, dark }: { kicker: string; title: string; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-bold uppercase tracking-widest text-accent">{kicker}</p>
      <h2 className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? "text-ink-foreground" : ""}`}>{title}</h2>
    </div>
  );
}

function QuoteForm() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  const field = "w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-ring/30";
  return (
    <section id="devis" className="bg-muted py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">Demande de devis</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Parlez-nous de votre besoin</h2>
          <p className="mt-5 text-muted-foreground">Indiquez le produit recherché et la quantité souhaitée. Onas Négoce revient vers vous.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-7 shadow-card lg:col-span-3">
          {sent ? (
            <div className="py-12 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground"><Check /></span>
              <h3 className="mt-5 text-xl font-bold">Merci, votre demande a bien été envoyée.</h3>
              <p className="mt-2 text-muted-foreground">Nous revenons vers vous rapidement.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Nom *" className={field} />
              <input required placeholder="Société *" className={field} />
              <input required type="tel" placeholder="Téléphone *" className={field} />
              <input required type="email" placeholder="Email *" className={field} />
              <select required defaultValue="" className={field}>
                <option value="" disabled>Produit recherché *</option>
                {products.map((p) => <option key={p.title}>{p.title}</option>)}
                <option>Autre</option>
              </select>
              <input placeholder="Quantité / besoin" className={field} />
              <textarea rows={4} placeholder="Message" className={`${field} sm:col-span-2`} />
              <button className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 font-bold text-accent-foreground transition hover:brightness-110 sm:col-span-2">
                Envoyer ma demande de devis <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
