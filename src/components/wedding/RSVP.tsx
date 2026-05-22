import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { z } from "zod";
import { SectionTitle } from "./LoveStory";
import { EVENTS, COUPLE } from "@/lib/wedding-data";

const rsvpSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(60, "Name too long"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20, "Too long")
    .regex(/^[+\d\s\-()]+$/, "Only digits, spaces, +, -, ( ) allowed"),
  guests: z.coerce.number().int().min(1, "At least 1").max(10, "Max 10 guests"),
  event: z.string().min(1),
  food: z.string().min(1),
  attending: z.enum(["yes", "no"]),
  wishes: z.string().trim().max(500, "Keep it under 500 characters").optional(),
});

type RSVPData = z.infer<typeof rsvpSchema>;
type RSVPErrors = Partial<Record<keyof RSVPData, string>>;

export function RSVP() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState<RSVPData | null>(null);

  return (
    <section className="relative overflow-hidden py-32 bg-temple">
      <div className="absolute inset-0 bg-aurora opacity-50" />
      <div className="relative mx-auto max-w-4xl px-6">
        <SectionTitle eyebrow="SECRET CHAMBER" title="RSVP" />

        <div className="relative mx-auto mt-16 min-h-[640px] w-full max-w-3xl">
          <AnimatePresence>
            {!open && (
              <motion.div exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center">
                <div className="relative h-full min-h-[640px] w-full overflow-hidden rounded-3xl gold-border shadow-royal">
                  <div className="absolute inset-y-0 left-0 w-1/2 origin-left bg-gradient-to-br from-maroon to-indigo-deep" style={{ borderRight: "1px solid rgba(255,209,102,0.5)" }}>
                    <DoorPanel side="right" />
                  </div>
                  <div className="absolute inset-y-0 right-0 w-1/2 origin-right bg-gradient-to-bl from-maroon to-indigo-deep" style={{ borderLeft: "1px solid rgba(255,209,102,0.5)" }}>
                    <DoorPanel side="left" />
                  </div>
                  <button
                    onClick={() => setOpen(true)}
                    className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-grad px-10 py-5 font-display text-sm tracking-[0.3em] text-primary-foreground shadow-gold transition hover:scale-110 animate-glow-pulse"
                  >
                    OPEN THE CHAMBER
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute inset-0"
              >
                <div className="w-full overflow-hidden rounded-3xl glass-strong p-6 sm:p-12 shadow-royal">
                  {!submitted ? (
                    <RSVPForm onDone={setSubmitted} />
                  ) : (
                    <BlessingSuccess data={submitted} onReset={() => { setSubmitted(null); setOpen(false); }} />
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function DoorPanel({ side }: { side: "left" | "right" }) {
  return (
    <div className={`absolute top-1/2 ${side === "left" ? "left-8" : "right-8"} -translate-y-1/2`}>
      <div className="grid h-28 w-28 sm:h-40 sm:w-40 place-items-center rounded-full border-2 border-gold/40 animate-spin-slow">
        <div className="h-16 w-16 sm:h-24 sm:w-24 rounded-full border border-gold/60 grid place-items-center">
          <span className="text-3xl sm:text-4xl">🕉️</span>
        </div>
      </div>
    </div>
  );
}

function buildWhatsAppMessage(d: RSVPData) {
  const lines = [
    `🌸 *RSVP for ${COUPLE.bride.name} & ${COUPLE.groom.name}* 🌸`,
    ``,
    `*Name:* ${d.name}`,
    `*Phone:* ${d.phone}`,
    `*Attending:* ${d.attending === "yes" ? "Yes, with joy! 💖" : "Sadly cannot make it 🙏"}`,
    `*Guests:* ${d.guests}`,
    `*Event:* ${d.event}`,
    `*Food:* ${d.food}`,
  ];
  if (d.wishes) {
    lines.push(``, `*Blessings:*`, d.wishes);
  }
  lines.push(``, `✨ Sent with love from the wedding website ✨`);
  return lines.join("\n");
}

function RSVPForm({ onDone }: { onDone: (d: RSVPData) => void }) {
  const [data, setData] = useState<RSVPData>({
    name: "",
    phone: "",
    guests: 1,
    event: "Wedding",
    food: "Vegetarian",
    attending: "yes",
    wishes: "",
  });
  const [errors, setErrors] = useState<RSVPErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const update = <K extends keyof RSVPData>(k: K, v: RSVPData[K]) => {
    setData((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = rsvpSchema.safeParse(data);
    if (!parsed.success) {
      const next: RSVPErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof RSVPData;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setSubmitting(true);
    try {
      const msg = encodeURIComponent(buildWhatsAppMessage(parsed.data));
      const url = `https://wa.me/${COUPLE.whatsapp}?text=${msg}`;
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {
      /* no-op */
    }
    // Save locally so guests can see a record
    try {
      const list = JSON.parse(localStorage.getItem("wedding-rsvps") || "[]");
      list.push({ ...parsed.data, at: new Date().toISOString() });
      localStorage.setItem("wedding-rsvps", JSON.stringify(list));
    } catch { /* ignore */ }
    setTimeout(() => {
      setSubmitting(false);
      onDone(parsed.data);
    }, 400);
  };

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-xl space-y-5">
      <div className="text-center">
        <p className="font-display text-xs tracking-[0.4em] text-gold/80">JOIN US</p>
        <h3 className="mt-2 font-script text-4xl text-gold-grad">Share your reply</h3>
        <p className="mt-2 text-sm text-foreground/70">Your reply will be sent to the family on WhatsApp.</p>
      </div>

      <Field label="Your Name" error={errors.name}>
        <input
          value={data.name}
          maxLength={60}
          onChange={(e) => update("name", e.target.value)}
          className={inputCls(!!errors.name)}
          placeholder="Full name"
        />
      </Field>

      <Field label="Phone (WhatsApp)" error={errors.phone}>
        <input
          inputMode="tel"
          value={data.phone}
          maxLength={20}
          onChange={(e) => update("phone", e.target.value)}
          className={inputCls(!!errors.phone)}
          placeholder="+91 98765 43210"
        />
      </Field>

      <Field label="Will you attend?" error={errors.attending}>
        <div className="flex gap-2">
          {(["yes", "no"] as const).map((v) => (
            <button
              type="button"
              key={v}
              onClick={() => update("attending", v)}
              className={`flex-1 rounded-full px-4 py-3 text-sm transition ${
                data.attending === v ? "bg-gold-grad text-primary-foreground shadow-gold" : "glass text-foreground/80 hover:text-gold"
              }`}
            >
              {v === "yes" ? "✨ Yes, with joy" : "🙏 Cannot make it"}
            </button>
          ))}
        </div>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Guests" error={errors.guests}>
          <input
            type="number"
            min={1}
            max={10}
            value={data.guests}
            onChange={(e) => update("guests", Number(e.target.value) as RSVPData["guests"])}
            className={inputCls(!!errors.guests)}
          />
        </Field>
        <Field label="Event" error={errors.event}>
          <select
            value={data.event}
            onChange={(e) => update("event", e.target.value)}
            className={inputCls(!!errors.event)}
          >
            {EVENTS.map((ev) => <option key={ev.name}>{ev.name}</option>)}
            <option>All Events</option>
          </select>
        </Field>
      </div>

      <Field label="Food Preference" error={errors.food}>
        <div className="flex flex-wrap gap-2">
          {["Vegetarian", "Non-Vegetarian", "Vegan", "Jain"].map((f) => (
            <button
              type="button"
              key={f}
              onClick={() => update("food", f)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                data.food === f ? "bg-gold-grad text-primary-foreground shadow-gold" : "glass text-foreground/80 hover:text-gold"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Best Wishes & Blessings" error={errors.wishes}>
        <textarea
          rows={3}
          value={data.wishes}
          maxLength={500}
          onChange={(e) => update("wishes", e.target.value)}
          placeholder={`Send a blessing for ${COUPLE.bride.name} & ${COUPLE.groom.name}...`}
          className={inputCls(!!errors.wishes)}
        />
        <div className="mt-1 text-right text-[10px] text-foreground/50">{(data.wishes || "").length}/500</div>
      </Field>

      <button
        type="submit"
        disabled={submitting}
        className="group relative w-full overflow-hidden rounded-full bg-gold-grad py-4 font-display text-sm tracking-[0.3em] text-primary-foreground shadow-gold transition hover:scale-[1.02] disabled:opacity-60"
      >
        <span className="relative z-10">
          {submitting ? "SENDING…" : "SEND VIA WHATSAPP ✦"}
        </span>
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
      </button>
    </form>
  );
}

const inputCls = (err: boolean) =>
  `w-full rounded-xl bg-indigo-deep/60 border px-4 py-3 text-foreground outline-none transition focus:shadow-gold ${
    err ? "border-rose focus:border-rose" : "border-gold/30 focus:border-gold"
  }`;

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-display text-[10px] tracking-[0.3em] text-gold/80">{label.toUpperCase()}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-rose">{error}</span>}
    </label>
  );
}

function BlessingSuccess({ data, onReset }: { data: RSVPData; onReset: () => void }) {
  const resend = () => {
    const url = `https://wa.me/${COUPLE.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(data))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <div className="relative grid place-items-center py-10 text-center">
      <div className="relative">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gold-grad shadow-gold"
        >
          <span className="text-5xl">🪔</span>
        </motion.div>
        <h3 className="mt-8 font-script text-5xl text-gold-grad text-shadow-gold">
          Thank you, {data.name.split(" ")[0]}!
        </h3>
        <p className="mt-4 max-w-md font-body text-lg text-foreground/85">
          {data.attending === "yes"
            ? `We can't wait to celebrate with you. Your WhatsApp message is ready to send to the family.`
            : `We'll miss you — thank you for the blessings. Your message has been prepared on WhatsApp.`}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button onClick={resend} className="rounded-full bg-gold-grad px-6 py-3 font-display text-xs tracking-[0.3em] text-primary-foreground shadow-gold hover:scale-105 transition">
            RESEND ON WHATSAPP
          </button>
          <button onClick={onReset} className="rounded-full glass px-6 py-3 font-display text-xs tracking-[0.3em] text-gold hover:text-gold-soft transition">
            SUBMIT ANOTHER
          </button>
        </div>
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ y: 200, opacity: 0, x: (Math.random() - 0.5) * 400 }}
            animate={{ y: -300, opacity: [0, 1, 0] }}
            transition={{ duration: 4 + Math.random() * 2, delay: i * 0.1, repeat: Infinity }}
            className="pointer-events-none absolute bottom-0 left-1/2 text-2xl"
          >
            🌸
          </motion.span>
        ))}
      </div>
    </div>
  );
}
