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
    // When a user clicks an inquiry button elsewhere on the page, reset prepared preview so they can review/edit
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
      className="bg-[#F4F7FB] border-t border-[#DFE6F0] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl mb-14">
          <p className="text-[13px] font-semibold text-[#0022B0] mb-3">
            Let&apos;s Connect
          </p>
          <h2 className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1528]">
            Get in Touch
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#334155]">
            Have a question about our company, product availability, or
            institutional supply? Reach us directly by phone, email, WhatsApp,
            Viber, or Facebook.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Direct contact directory */}
          <div className="lg:col-span-5">
            <div className="divide-y divide-[#D6DFEC] border-y border-[#D6DFEC]">
              {/* Phone */}
              <div className="py-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#5B6B82] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#0022B0]" />
                    Phone Number
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-1.5 block font-[var(--font-mono)] tabular-nums text-[17px] font-medium text-[#0B1528] hover:text-[#0022B0] transition-colors"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY_INFO.phoneDisplay, 'phone')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#334155] hover:text-[#0B1528] bg-white border border-[#DFE6F0] rounded-lg transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0]"
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0022B0]" />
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
              <div className="py-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#5B6B82] flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#0022B0]" />
                    Official Email
                  </p>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="mt-1.5 block text-[15px] font-medium text-[#0B1528] hover:text-[#0022B0] transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#334155] hover:text-[#0B1528] bg-white border border-[#DFE6F0] rounded-lg transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0]"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0022B0]" />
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
              <div className="py-5">
                <p className="text-xs font-medium text-[#5B6B82] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0022B0]" />
                  Location
                </p>
                <p className="mt-1.5 text-[15px] font-medium text-[#0B1528]">
                  {COMPANY_INFO.location}
                </p>
                <a
                  href={COMPANY_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#0022B0] hover:text-[#00198A] transition-colors"
                >
                  Open Google Maps for directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Hours */}
              <div className="py-5">
                <p className="text-xs font-medium text-[#5B6B82] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0022B0]" />
                  Business Hours
                </p>
                <p className="mt-1.5 font-[var(--font-mono)] tabular-nums text-[15px] font-medium text-[#0B1528]">
                  {COMPANY_INFO.hours}
                </p>
                <p className="mt-1 text-sm text-[#5B6B82]">
                  Medical supply for hospitals and healthcare institutions.
                </p>
              </div>
            </div>

            {/* Direct messaging channels */}
            <div className="mt-7">
              <p className="text-xs font-medium text-[#5B6B82] mb-3">
                Direct Channels
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Voyager Pharmaceuticals, I would like to inquire about institutional medicine supply.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0B1528] bg-white border border-[#DFE6F0] hover:border-[#0022B0] hover:text-[#0022B0] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={COMPANY_INFO.viberHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0B1528] bg-white border border-[#DFE6F0] hover:border-[#0022B0] hover:text-[#0022B0] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  Viber
                </a>
                <a
                  href={COMPANY_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0B1528] bg-white border border-[#DFE6F0] hover:border-[#0022B0] hover:text-[#0022B0] rounded-lg transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4" />
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Dual WhatsApp / Email inquiry composer */}
          <div className="lg:col-span-7 bg-white border border-[#DFE6F0] rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EEF2F7]">
              <div>
                <h3 className="font-[var(--font-display)] text-[22px] font-bold text-[#0B1528] tracking-[-0.015em]">
                  Send us a message
                </h3>
                <p className="text-sm text-[#5B6B82] mt-1">
                  Prepare a structured inquiry for WhatsApp or email.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Choose inquiry channel"
                className="inline-flex items-center gap-1 p-1 bg-[#F4F7FB] border border-[#DFE6F0] rounded-lg w-fit shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={channel === 'whatsapp'}
                  onClick={() => {
                    setChannel('whatsapp');
                    setPrepared(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    channel === 'whatsapp'
                      ? 'bg-white text-[#0022B0] border border-[#DFE6F0]'
                      : 'text-[#5B6B82] hover:text-[#0B1528]'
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
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    channel === 'email'
                      ? 'bg-white text-[#0022B0] border border-[#DFE6F0]'
                      : 'text-[#5B6B82] hover:text-[#0B1528]'
                  }`}
                >
                  Email
                </button>
              </div>
            </div>

            {prepared ? (
              <div className="mt-6 space-y-6">
                <div className="p-4 rounded-xl bg-[#EEF2FB] border border-[#C7D6F5] flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0022B0] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B1528]">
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
                  <p className="text-xs font-medium text-[#5B6B82] mb-2">
                    Prepared Message Preview
                  </p>
                  <pre className="whitespace-pre-wrap font-[var(--font-sans)] text-sm leading-relaxed text-[#0B1528] bg-[#F4F7FB] border border-[#DFE6F0] rounded-xl p-4">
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
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0022B0] hover:bg-[#00198A] rounded-lg transition-colors whitespace-nowrap"
                  >
                    {prepared.channel === 'whatsapp'
                      ? 'Open in WhatsApp'
                      : 'Open Email Draft'}
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(prepared.text, 'prepared')}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#0B1528] bg-white border border-[#DFE6F0] hover:bg-[#F4F7FB] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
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
                    className="px-4 py-3 text-sm font-medium text-[#5B6B82] hover:text-[#0B1528] transition-colors cursor-pointer"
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
                      className="block text-sm font-medium text-[#0B1528] mb-1.5"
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
                      className={`w-full px-4 py-2.5 text-[15px] text-[#0B1528] placeholder:text-[#8A98AC] bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0] ${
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
                      className="block text-sm font-medium text-[#0B1528] mb-1.5"
                    >
                      Your contact number
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="Enter your contact number"
                      className="w-full px-4 py-2.5 text-[15px] text-[#0B1528] placeholder:text-[#8A98AC] bg-white border border-[#CBD5E1] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-org"
                      className="block text-sm font-medium text-[#0B1528] mb-1.5"
                    >
                      Hospital / Institution
                    </label>
                    <input
                      id="inquiry-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Optional organization name"
                      className="w-full px-4 py-2.5 text-[15px] text-[#0B1528] placeholder:text-[#8A98AC] bg-white border border-[#CBD5E1] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-topic"
                      className="block text-sm font-medium text-[#0B1528] mb-1.5"
                    >
                      Specialty or Category
                    </label>
                    <select
                      id="inquiry-topic"
                      value={selectedTopic}
                      onChange={(e) => onTopicChange(e.target.value)}
                      className="w-full px-4 py-2.5 text-[15px] text-[#0B1528] bg-white border border-[#CBD5E1] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0]"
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
                    className="block text-sm font-medium text-[#0B1528] mb-1.5"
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
                    placeholder="How can we help with your medicine supply requirements?"
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-2.5 text-[15px] text-[#0B1528] placeholder:text-[#8A98AC] bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0022B0] focus:border-[#0022B0] resize-y ${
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

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-medium text-white bg-[#0022B0] hover:bg-[#00198A] transition-colors rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0022B0] focus-visible:ring-offset-2"
                  >
                    {channel === 'whatsapp'
                      ? 'Continue to WhatsApp'
                      : 'Prepare Email Inquiry'}
                  </button>
                </div>
              </form>
            )}

            <p className="mt-6 pt-5 border-t border-[#EEF2F7] text-xs leading-relaxed text-[#5B6B82]">
              No data is stored on this website. Your message is sent only if
              you confirm it in WhatsApp or your email app. Avoid including
              sensitive medical information.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
