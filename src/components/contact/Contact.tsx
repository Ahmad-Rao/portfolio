import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  Twitter,
} from 'lucide-react'
import SectionHeading from '@/components/common/SectionHeading'
import Reveal from '@/components/common/Reveal'
import { profile } from '@/data/profile'
import { socialLinks } from '@/data/social'

const contactSchema = z.object({
  name: z.string().min(2, 'Tell me your name (at least 2 characters).'),
  email: z.string().email('That email address does not look right.'),
  subject: z.string().min(3, 'Add a short subject.'),
  message: z.string().min(10, 'A little more detail helps - at least 10 characters.'),
})

type ContactValues = z.infer<typeof contactSchema>

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  twitter: Twitter,
} as const

type SendStatus = 'idle' | 'mailto' | 'success' | 'error'

export default function Contact() {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT
  const [status, setStatus] = useState<SendStatus>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  })

  const configuredSocials = socialLinks.filter((link) => link.url)

  const onSubmit = async (values: ContactValues) => {
    setStatus('idle')

    // No endpoint configured: open the visitor's email app with the message pre-filled.
    if (!endpoint) {
      const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
        values.subject,
      )}&body=${encodeURIComponent(`${values.message}\n\n- ${values.name} (${values.email})`)}`
      window.location.href = mailto
      setStatus('mailto')
      return
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_15%,rgba(215,168,76,0.1),transparent_55%),radial-gradient(ellipse_at_10%_85%,rgba(118,42,43,0.18),transparent_50%)]"
        aria-hidden="true"
      />

      <div className="section-shell relative">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                index="05"
                label="Contact"
                japanese="縁"
                title={
                  <>
                    The <span className="italic text-sage-gold/90">Connection</span>
                  </>
                }
                description="A good collaboration starts like a desert crossing - with a clear direction and someone you trust. Tell me what you are building."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 space-y-4 md:mt-10">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-3 text-sm text-ivory/70 transition-colors hover:text-sage-gold"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 transition-colors group-hover:border-sage-gold/50">
                    <Mail className="h-4 w-4" />
                  </span>
                  {profile.email}
                </a>

                <p className="flex items-center gap-3 text-sm text-ivory/50">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15">
                    <MapPin className="h-4 w-4 text-sage-gold/70" />
                  </span>
                  {profile.location}
                </p>
              </div>
            </Reveal>

            {configuredSocials.length > 0 ? (
              <Reveal delay={0.15}>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {configuredSocials.map((link) => {
                    const Icon = socialIcons[link.icon]
                    return (
                      <li key={link.label}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-2 rounded-full border border-ivory/15 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-ivory/50 transition-colors hover:border-sage-gold/50 hover:text-sage-gold"
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {link.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>
            ) : null}

            <Reveal delay={0.2}>
              <p className="mt-10 max-w-md border-l border-crimson/50 pl-4 font-display text-lg italic leading-snug text-ivory/45">
                {profile.missionStatement}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-2xl border border-ivory/10 bg-charcoal/50 p-6 backdrop-blur md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="field-label">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    className="field-input"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    {...register('name')}
                  />
                  {errors.name ? (
                    <p id="name-error" className="field-error">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="field-label">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="field-input"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    {...register('email')}
                  />
                  {errors.email ? (
                    <p id="email-error" className="field-error">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="field-label">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="What is this about?"
                  className="field-input"
                  aria-invalid={errors.subject ? 'true' : 'false'}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  {...register('subject')}
                />
                {errors.subject ? (
                  <p id="subject-error" className="field-error">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="field-label">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me about the project, the timeline and what success looks like."
                  className="field-input resize-none"
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  {...register('message')}
                />
                {errors.message ? (
                  <p id="message-error" className="field-error">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send the message
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>

              <div aria-live="polite" className="mt-4 min-h-[20px] text-xs leading-relaxed">
                {status === 'success' ? (
                  <p className="flex items-start gap-2 text-sage-gold">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    Message sent - thank you. I will get back to you soon.
                  </p>
                ) : null}
                {status === 'error' ? (
                  <p className="flex items-start gap-2 text-desert-red">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    Something went wrong and nothing was sent. Please email me directly at{' '}
                    <a href={`mailto:${profile.email}`} className="underline">
                      {profile.email}
                    </a>
                    .
                  </p>
                ) : null}
                {status === 'mailto' ? (
                  <p className="text-ivory/50">
                    Your email app should be open with the message. Delivery is not tracked
                    here - you can also email{' '}
                    <a href={`mailto:${profile.email}`} className="text-sage-gold underline">
                      {profile.email}
                    </a>
                    .
                  </p>
                ) : null}
                {!endpoint && status === 'idle' ? (
                  <p className="text-ivory/30">
                    Form delivery is not configured yet - submitting opens your email app.
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
