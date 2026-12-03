"use client";

import { FormEvent, useState } from "react";
import {
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { EditorialReveal } from "@/components/MotionPrimitives";

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Renseignement produit");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Veuillez renseigner votre nom complet.";
    }
    if (!phone.trim() || phone.trim().length < 6) {
      next.phone = "Veuillez indiquer un numéro de téléphone valide.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "L'adresse e-mail semble invalide.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Votre message doit contenir au moins 10 caractères.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <EditorialReveal className="border-b border-[#101010]/10 pb-10 mb-14">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
            Service Client &amp; Rendez-vous
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#101010]">
            Contactez la Maison
          </h1>
          <p className="mt-4 text-sm text-[#554238] font-light max-w-xl">
            Une question sur une taille, une disponibilité ou une commande
            spéciale ? Notre équipe est à votre écoute.
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Coordinates */}
          <EditorialReveal className="lg:col-span-5 space-y-8">
            <div className="border border-[#101010]/10 p-7 bg-[#E8DCCB]/25">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A15B] mb-2">
                Commande &amp; Conseil Direct
              </p>
              <h2 className="font-serif text-2xl text-[#101010] mb-3">
                WhatsApp Officiel (Démonstration)
              </h2>
              <p className="text-sm text-[#554238] font-light mb-5">
                Réponse rapide pour vérifier la disponibilité et finaliser vos
                achats.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#101010] text-[#FAF8F4] hover:bg-[#C6A15B] hover:text-[#101010] px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {SITE_CONFIG.whatsapp.rawDisplay}
              </a>
            </div>

            <div className="space-y-6 border-t border-[#101010]/10 pt-6">
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#554238]/75">
                    Téléphone
                  </p>
                  <p className="text-sm text-[#101010] mt-1">
                    {SITE_CONFIG.contact.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#554238]/75">
                    Adresse de la boutique (à compléter)
                  </p>
                  <p className="text-sm text-[#101010] mt-1">
                    {SITE_CONFIG.contact.address}
                  </p>
                  <p className="text-xs text-[#554238]/75 mt-0.5">
                    {SITE_CONFIG.contact.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#554238]/75">
                    Horaires d&apos;ouverture (à compléter)
                  </p>
                  <p className="text-sm text-[#101010] mt-1">
                    {SITE_CONFIG.contact.hours}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#101010]/10">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#554238]/75 mb-3">
                  Réseaux Sociaux
                </p>
                <div className="flex flex-wrap gap-3">
                  {SITE_CONFIG.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#101010]/20 px-4 py-2 text-xs text-[#101010] hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
                    >
                      {s.name === "Instagram" && (
                        <Camera className="w-3.5 h-3.5" />
                      )}
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* Right: Validated Interactive Form */}
          <EditorialReveal delay={0.12} className="lg:col-span-7">
            <div className="border border-[#101010]/15 p-6 sm:p-10 bg-[#FAF8F4]">
              <h2 className="font-serif text-3xl font-light text-[#101010] mb-2">
                Envoyer un message
              </h2>
              <p className="text-xs text-[#554238] font-light mb-8">
                Remplissez ce formulaire ou poursuivez directement la discussion
                sur WhatsApp.
              </p>

              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#C6A15B] mx-auto" />
                  <h3 className="font-serif text-2xl text-[#101010]">
                    Merci {name}, votre message a bien été enregistré
                  </h3>
                  <p className="text-sm text-[#554238] font-light max-w-md mx-auto">
                    Ceci est une démonstration interactive. Pour une réponse
                    immédiate, vous pouvez également transmettre votre demande
                    sur WhatsApp.
                  </p>
                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Bonjour Femmes de Luxe Fashion ! Je suis ${name} (${phone}). Sujet : ${subject}. ${message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#101010] text-[#FAF8F4] hover:bg-[#C6A15B] hover:text-[#101010] px-6 py-3 text-[11px] uppercase tracking-[0.2em] inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Envoyer via WhatsApp
                    </a>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setPhone("");
                        setEmail("");
                        setMessage("");
                      }}
                      className="border border-[#101010]/25 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#101010] cursor-pointer"
                    >
                      Nouveau message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.22em] text-[#101010] mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Votre nom"
                        className="w-full border border-[#101010]/20 focus:border-[#C6A15B] bg-transparent px-4 py-3 text-sm text-[#101010] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="text-[11px] text-red-700 mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.22em] text-[#101010] mb-2">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+226 ..."
                        className="w-full border border-[#101010]/20 focus:border-[#C6A15B] bg-transparent px-4 py-3 text-sm text-[#101010] focus:outline-none transition-colors"
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-red-700 mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.22em] text-[#101010] mb-2">
                        Adresse e-mail
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nom@exemple.com"
                        className="w-full border border-[#101010]/20 focus:border-[#C6A15B] bg-transparent px-4 py-3 text-sm text-[#101010] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-700 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.22em] text-[#101010] mb-2">
                        Objet
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full border border-[#101010]/20 focus:border-[#C6A15B] bg-[#FAF8F4] px-4 py-3 text-sm text-[#101010] focus:outline-none transition-colors"
                      >
                        <option>Renseignement produit</option>
                        <option>Disponibilité &amp; Taille</option>
                        <option>Commande personnalisée</option>
                        <option>Prise de rendez-vous</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#101010] mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Précisez l'article ou votre demande..."
                      className="w-full border border-[#101010]/20 focus:border-[#C6A15B] bg-transparent px-4 py-3 text-sm text-[#101010] focus:outline-none transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-700 mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#101010] text-[#FAF8F4] hover:bg-[#C6A15B] hover:text-[#101010] px-8 py-4 text-[11px] uppercase tracking-[0.24em] font-medium inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Envoyer le message
                  </button>
                </form>
              )}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </div>
  );
}
