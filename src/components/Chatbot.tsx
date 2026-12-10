import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const answers: { [k: string]: string } = {
  "Lubrifiants industriels":
    "Nous distribuons des lubrifiants industriels et des lubrifiants spéciaux. Pour une référence précise, le plus simple est de nous envoyer une demande de devis.",
  "Huiles & graisses":
    "Nous proposons des huiles et graisses industrielles, ainsi que des huiles de perçage et de coupe. Précisez votre besoin dans le formulaire de devis.",
  "Silicones & mastics":
    "Nous distribuons des silicones, mastics et colles industrielles. Indiquez l'usage visé dans le formulaire et nous revenons vers vous.",
  "Demander un devis": "Parfait, je vous dirige vers le formulaire de demande de devis.",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Bonjour 👋 Que recherchez-vous ?" }]);

  const pick = (q: string) => {
    setMsgs((m) => [...m, { from: "user", text: q }, { from: "bot", text: answers[q] ?? "" }]);
    if (q === "Demander un devis") {
      setTimeout(() => document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" }), 400);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-xl border border-border bg-card shadow-card animate-rise">
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-ink-foreground">
            <div>
              <p className="text-sm font-bold">Onas Négoce</p>
              <p className="text-xs text-ink-muted">Assistant</p>
            </div>
            <button aria-label="Fermer" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
          </div>
          <div className="max-h-72 space-y-2 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div key={i} className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${m.from === "bot" ? "bg-muted text-foreground" : "ml-auto bg-primary text-primary-foreground"}`}>
                {m.text}
              </div>
            ))}
            <p className="pt-1 text-xs text-muted-foreground">Pour toute autre question, contactez directement Onas Négoce via le formulaire.</p>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-border p-3">
            {Object.keys(answers).map((q) => (
              <button key={q} onClick={() => pick(q)} className="rounded-full border border-border px-3 py-1 text-xs font-medium transition hover:border-accent hover:bg-accent/10">
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        aria-label="Ouvrir l'assistant"
        onClick={() => setOpen((o) => !o)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-card transition hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
