import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Clock,
} from 'lucide-react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  COMPANY_INFO,
  INQUIRY_TOPICS,
} from '../data/siteData';
import { NepalLineMap } from './NepalLineMap';

type ChannelMode = 'whatsapp' | 'email';

interface ContactSectionProps {
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
}

interface FormErrors {
  name?: string;
  message?: string;
}

export function ContactSection({
  selectedTopic,
  onTopicChange,
}: ContactSectionProps) {
  const [channel, setChannel] = useState<ChannelMode>('whatsapp');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<{
    subject: string;
    text: string;
    href: string;
    channel: ChannelMode;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    setPrepared(null);
  }, [selectedTopic]);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => {
        setCopiedField((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted sandboxes
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please describe your inquiry or medicine requirement.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const lines = [
      `Hello Voyager Pharmaceuticals,`,
      '',
      `Topic: ${selectedTopic}`,
      `Name: ${name.trim()}`,
      organization.trim() ? `Institution: ${organization.trim()}` : null,
      contactNumber.trim() ? `Contact Number: ${contactNumber.trim()}` : null,
      '',
      `Inquiry:`,
      message.trim(),
    ].filter((line): line is string => line !== null);

    const formattedText = lines.join('\n');
    const subject = `Inquiry: ${selectedTopic} — ${name.trim()}`;
    const href =
      channel === 'whatsapp'
        ? buildWhatsAppUrl(formattedText)
        : buildMailtoUrl(subject, formattedText);

    setPrepared({ subject, text: formattedText, href, channel });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#EDF3FF] via-[#F2F9FD] to-[#E8F7F4] border-t border-[#D5E1F5] scroll-mt-[120px] sm:scroll-mt-[140px] md:scroll-mt-[160px]"
    >
      <NepalLineMap
        variant="light"
        className="absolute inset-0 flex items-center justify-center p-6 lg:p-12"
      />
      <div className="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <div className="max-w-2xl mb-14">
          <p className="text-[14px] font-bold text-[#0022B0] mb-3">
            Let&apos;s Connect
          </p>
          <h2 className="font-[var(--font-display)] text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0B1528]">
            Get in Touch
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#334155]">
            Have a question about our product portfolio, availability, or
            institutional healthcare supply requirements? Reach us directly by
            phone, email, WhatsApp, Viber, or Facebook.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Colorful direct contact cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Phone */}
            <div className="rounded-xl bg-[#EEF3FF] border border-[#C6D6FB] p-5 flex items-start justify-between gap-4 transition-shadow duration-200 hover:shadow-[0_8px_22px_rgba(0,34,176,0.08)]">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0022B0] flex items-center gap-1.5">
                  <Phone className="w-4 h-4" />
                  Phone Number
                </p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="mt-1.5 block font-[var(--font-mono)] tabular-nums text-[18px] font-semibold text-[#0B1F66] hover:text-[#0022B0] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(COMPANY_INFO.phoneDisplay, 'phone')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0022B0] bg-white border border-[#C6D6FB] hover:bg-[#0022B0] hover:text-white rounded-lg transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0]"
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Email */}
            <div className="rounded-xl bg-[#E9F6FC] border border-[#B6DEF2] p-5 flex items-start justify-between gap-4 transition-shadow duration-200 hover:shadow-[0_8px_22px_rgba(2,132,199,0.08)]">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0369A1] flex items-center gap-1.5">
                  <Mail className="w-4 h-4" />
                  Official Email
                </p>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="mt-1.5 block text-[15px] font-semibold text-[#0B3C5D] hover:text-[#0284C7] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0369A1] bg-white border border-[#B6DEF2] hover:bg-[#0284C7] hover:text-white rounded-lg transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Location */}
            <div className="rounded-xl bg-[#E7F7F4] border border-[#B0E2DA] p-5 transition-shadow duration-200 hover:shadow-[0_8px_22px_rgba(13,148,136,0.08)]">
              <p className="text-xs font-bold text-[#0F766E] flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                Location
              </p>
              <p className="mt-1.5 text-[16px] font-semibold text-[#0B4A45]">
                {COMPANY_INFO.location}
              </p>
              <a
                href={COMPANY_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] transition-colors"
              >
                Open Google Maps for directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Hours */}
            <div className="rounded-xl bg-[#F2EEFF] border border-[#D0C6FA] p-5 transition-shadow duration-200 hover:shadow-[0_8px_22px_rgba(79,70,229,0.08)]">
              <p className="text-xs font-bold text-[#4338CA] flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                Business Hours
              </p>
              <p className="mt-1.5 font-[var(--font-mono)] tabular-nums text-[16px] font-semibold text-[#281E78]">
                {COMPANY_INFO.hours}
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Institutional healthcare supplies for hospitals, clinics, and
                healthcare institutions.
              </p>
            </div>

            {/* Vibrant direct messaging channels */}
            <div className="pt-3">
              <p className="text-xs font-bold text-[#334155] mb-3">
                Direct Channels
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Voyager Pharmaceuticals, I would like to inquire about institutional healthcare supplies.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={COMPANY_INFO.viberHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-lg transition-colors whitespace-nowrap shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2"
                >
                  <Phone className="w-4 h-4" />
                  Viber
                </a>
                <a
                  href={COMPANY_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Crisp white inquiry composer with gradient header bar */}
          <div className="lg:col-span-7 bg-white border border-[#C6D6FB] rounded-2xl overflow-hidden shadow-[0_14px_40px_rgba(0,34,176,0.08)]">
            <div className="h-2 w-full bg-gradient-to-r from-[#0022B0] via-[#0284C7] to-[#0D9488]" />

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5ECF7]">
                <div>
                  <h3 className="font-[var(--font-display)] text-[23px] font-bold text-[#0B1528] tracking-[-0.015em]">
                    Send us a message
                  </h3>
                  <p className="text-sm text-[#475569] mt-1">
                    Prepare a structured inquiry for WhatsApp or email.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Choose inquiry channel"
                  className="inline-flex items-center gap-1 p-1 bg-[#EEF3FF] border border-[#C6D6FB] rounded-lg w-fit shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={channel === 'whatsapp'}
                    onClick={() => {
                      setChannel('whatsapp');
                      setPrepared(null);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] ${
                      channel === 'whatsapp'
                        ? 'bg-[#0022B0] text-white'
                        : 'text-[#334155] hover:text-[#0022B0]'
                    }`}
                  >
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={channel === 'email'}
                    onClick={() => {
                      setChannel('email');
                      setPrepared(null);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] ${
                      channel === 'email'
                        ? 'bg-[#0022B0] text-white'
                        : 'text-[#334155] hover:text-[#0022B0]'
                    }`}
                  >
                    Email
                  </button>
                </div>
              </div>

              {prepared ? (
                <div className="mt-6 space-y-6">
                  <div className="p-4 rounded-xl bg-[#E7F7F4] border border-[#99D6CC] flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-[#0B4A45]">
                        Your {prepared.channel === 'whatsapp' ? 'WhatsApp' : 'email'} message is ready
                      </p>
                      <p className="text-sm text-[#334155] mt-0.5">
                        Review the prepared inquiry below and open{' '}
                        {prepared.channel === 'whatsapp'
                          ? 'WhatsApp to confirm and send it.'
                          : 'your email app to review and send it.'}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#475569] mb-2">
                      Prepared Message Preview
                    </p>
                    <pre className="whitespace-pre-wrap font-[var(--font-sans)] text-sm leading-relaxed text-[#0B1528] bg-[#F4F8FF] border border-[#C6D6FB] rounded-xl p-4">
                      {prepared.text}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={prepared.href}
                      target={prepared.channel === 'whatsapp' ? '_blank' : undefined}
                      rel={
                        prepared.channel === 'whatsapp'
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0022B0] to-[#0284C7] hover:from-[#00198A] hover:to-[#0369A1] rounded-lg transition-all whitespace-nowrap"
                    >
                      {prepared.channel === 'whatsapp'
                        ? 'Open in WhatsApp'
                        : 'Open Email Draft'}
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(prepared.text, 'prepared')}
                      className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B1528] bg-white border border-[#C6D6FB] hover:bg-[#EEF3FF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedField === 'prepared' ? (
                        <>
                          <Check className="w-4 h-4 text-[#0022B0]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy Message
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPrepared(null)}
                      className="px-4 py-3 text-sm font-semibold text-[#475569] hover:text-[#0B1528] transition-colors cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-semibold text-[#0B1528] mb-1.5"
                      >
                        Your name <span className="text-[#0022B0]">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full px-4 py-2.5 text-[15px] text-[#0B1528] placeholder:text-[#8A98AC] bg-[#F8FAFF] border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0] focus:bg-white ${
                          errors.name ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-sm font-semibold text-[#0B1528] mb-1.5"
                      >
                        Your contact number
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        placeholder="Enter your contact number"
                        className="w-full px-4 py-2.5 text-[15px] text-[#0B1528] placeholder:text-[#8A98AC] bg-[#F8FAFF] border border-[#CBD5E1] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-org"
                        className="block text-sm font-semibold text-[#0B1528] mb-1.5"
                      >
                        Hospital / Institution
                      </label>
                      <input
                        id="inquiry-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Optional organization name"
                        className="w-full px-4 py-2.5 text-[15px] text-[#0B1528] placeholder:text-[#8A98AC] bg-[#F8FAFF] border border-[#CBD5E1] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-topic"
                        className="block text-sm font-semibold text-[#0B1528] mb-1.5"
                      >
                        Specialty or Category
                      </label>
                      <select
                        id="inquiry-topic"
                        value={selectedTopic}
                        onChange={(e) => onTopicChange(e.target.value)}
                        className="w-full px-4 py-2.5 text-[15px] text-[#0B1528] bg-[#F8FAFF] border border-[#CBD5E1] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0] focus:bg-white"
                      >
                        {INQUIRY_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-semibold text-[#0B1528] mb-1.5"
                    >
                      Your message <span className="text-[#0022B0]">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="How can we help with your institutional healthcare supply requirements?"
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-4 py-2.5 text-[15px] text-[#0B1528] placeholder:text-[#8A98AC] bg-[#F8FAFF] border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0] focus:bg-white resize-y ${
                        errors.message ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold text-white bg-gradient-to-r from-[#0022B0] via-[#0277BD] to-[#0D9488] hover:from-[#00198A] hover:via-[#01609C] hover:to-[#0F766E] transition-all rounded-lg whitespace-nowrap shrink-0 shadow-[0_8px_22px_rgba(0,34,176,0.22)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] focus-visible:ring-offset-2"
                    >
                      {channel === 'whatsapp'
                        ? 'Continue to WhatsApp'
                        : 'Prepare Email Inquiry'}
                    </button>
                  </div>
                </form>
              )}

              <p className="mt-6 pt-5 border-t border-[#E5ECF7] text-xs leading-relaxed text-[#5B6B82]">
                No data is stored on this website. Your message is sent only if
                you confirm it in WhatsApp or your email app. Avoid including
                sensitive medical information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
