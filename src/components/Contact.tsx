import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, PsiMark } from './icons'
import { contactIntents, links } from '../data/site'

type Values = {
  name: string
  email: string
  intent: string
  message: string
  company: string
}

type Errors = Partial<Record<keyof Values, string>>

const INITIAL: Values = { name: '', email: '', intent: '', message: '', company: '' }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'ENTER YOUR NAME.'
  if (!EMAIL.test(values.email.trim())) errors.email = 'ENTER A VALID EMAIL ADDRESS.'
  if (!values.intent) errors.intent = 'SELECT AN INTENT.'
  if (values.message.trim().length < 20) errors.message = 'ADD AT LEAST 20 CHARACTERS.'
  return errors
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // fall through to the legacy path
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;'
    document.body.appendChild(area)
    area.select()
    const copied = document.execCommand('copy')
    area.remove()
    return copied
  } catch {
    return false
  }
}

export default function Contact() {
  const [values, setValues] = useState<Values>(INITIAL)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')
  const [brief, setBrief] = useState('')
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const setField = (field: keyof Values) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const reset = () => {
    setValues(INITIAL)
    setErrors({})
    setStatus('idle')
    setBrief('')
    setCopyState('idle')
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (values.company.trim()) return

    const next = validate(values)
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) {
      window.requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${first}"]`)
          ?.focus({ preventScroll: false })
      })
      return
    }

    const text = [
      'PSI.AIFF — ENQUIRY',
      '',
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Intent: ${values.intent}`,
      '',
      'Message:',
      values.message.trim(),
      '',
      '— Brief prepared via the PSI.AIFF site. Send as a direct message.',
    ].join('\n')

    setBrief(text)
    setStatus('sent')
    setCopyState('idle')
    window.open(links.instagramArtistDM, '_blank', 'noopener,noreferrer')
    void copyText(text).then((ok) => setCopyState(ok ? 'copied' : 'failed'))
  }

  const copyAgain = () => {
    if (!brief) return
    setCopyState('idle')
    void copyText(brief).then((ok) => setCopyState(ok ? 'copied' : 'failed'))
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="page">
        <header className="section-head contact__head">
          <div>
            <p className="section-head__eyebrow mono">
              <span>06 / CONTACT</span>
            </p>
            <h2 className="section-head__title" id="contact-title">
              CONNECT
              <br />
              BELOW THE <span className="acid">SURFACE</span>
            </h2>
          </div>
          <div className="section-head__meta mono">
            <strong>END OF SURVEY</strong>
            <span>−1200 M</span>
          </div>
        </header>

        <div className="contact__grid">
          <div className="contact__aside">
            <p className="contact__lede">
              No public email. No contact form that disappears into a void. Write the brief here,
              then send it straight to Instagram.
            </p>

            <div className="contact__direct">
              <p className="mono contact__direct-title">DIRECT CHANNELS / VERIFIED</p>
              <ul>
                <li>
                  <a href={links.instagramArtist} target="_blank" rel="noreferrer">
                    <span className="mono">INSTAGRAM / ARTIST</span>
                    <span className="contact__handle">@psi.aiff</span>
                    <ArrowUpRight className="contact__arrow" />
                  </a>
                </li>
                <li>
                  <a href={links.soundcloud} target="_blank" rel="noreferrer">
                    <span className="mono">SOUNDCLOUD</span>
                    <span className="contact__handle">PSI Ψ</span>
                    <ArrowUpRight className="contact__arrow" />
                  </a>
                </li>
                <li>
                  <a href={links.instagramCollective} target="_blank" rel="noreferrer">
                    <span className="mono">INSTAGRAM / COLLECTIVE</span>
                    <span className="contact__handle">@subschematic.collective</span>
                    <ArrowUpRight className="contact__arrow" />
                  </a>
                </li>
                <li>
                  <a href={links.whatsapp} target="_blank" rel="noreferrer">
                    <span className="mono">COMMUNITY / WHATSAPP</span>
                    <span className="contact__handle">Join the collective</span>
                    <ArrowUpRight className="contact__arrow" />
                  </a>
                </li>
                <li>
                  <a href={links.threads} target="_blank" rel="noreferrer">
                    <span className="mono">THREADS</span>
                    <span className="contact__handle">@psi.aiff</span>
                    <ArrowUpRight className="contact__arrow" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="contact__how">
              <span className="mono">HOW THIS WORKS</span>
              <p>
                The form validates your message, copies a formatted brief, and opens Instagram DM.
                The site never claims an email address for the artist and never sends anything on
                its own.
              </p>
            </div>

            <PsiMark className="contact__psi" />
          </div>

          <div className="contact__panel">
            <div className="contact__panel-top">
              <span className="mono">ENQUIRY CONSOLE / IG HANDOFF</span>
              <span className="mono">SECURE / NO STORAGE</span>
            </div>

            {status === 'sent' ? (
              <div className="contact__result" role="status" aria-live="polite">
                <div className="contact__result-top">
                  <span className="mono">SIGNAL PREPARED</span>
                  <button type="button" className="mono contact__restart" onClick={reset}>
                    START OVER
                  </button>
                </div>

                <h3 className="contact__result-title display">
                  THE BRIEF IS
                  <br />
                  ON YOUR <span className="acid">CLIPBOARD.</span>
                </h3>

                <p className="contact__result-copy">
                  Instagram should have opened in a new tab. Paste the brief into the DM with
                  @psi.aiff and send it when you are ready.
                </p>

                <p className={`mono contact__copy-state is-${copyState}`}>
                  {copyState === 'copied'
                    ? 'COPIED TO CLIPBOARD.'
                    : copyState === 'failed'
                      ? 'CLIPBOARD BLOCKED — SELECT AND COPY THE BRIEF BELOW.'
                      : 'COPYING BRIEF…'}
                </p>

                <textarea
                  className="contact__brief"
                  value={brief}
                  readOnly
                  aria-label="Prepared enquiry brief"
                  onFocus={(event) => event.currentTarget.select()}
                />

                <div className="contact__result-actions">
                  <button type="button" className="btn" onClick={copyAgain}>
                    <span>COPY AGAIN</span>
                  </button>
                  <a
                    className="btn btn--solid"
                    href={links.instagramArtistDM}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>OPEN INSTAGRAM DM</span>
                    <ArrowUpRight className="btn__arrow" />
                  </a>
                  <a
                    className="contact__result-link mono"
                    href={links.instagramCollectiveDM}
                    target="_blank"
                    rel="noreferrer"
                  >
                    COLLECTIVE DM <ArrowUpRight className="inline-icon" />
                  </a>
                </div>

                <p className="mono contact__result-note">
                  IF INSTAGRAM DID NOT OPEN, USE THE BUTTON ABOVE. NOTHING LEAVES THIS BROWSER
                  AUTOMATICALLY.
                </p>
              </div>
            ) : (
              <form className="contact__form" ref={formRef} onSubmit={onSubmit} noValidate>
                <div className="contact__row">
                  <div className={`field ${errors.name ? 'has-error' : ''}`}>
                    <label className="mono" htmlFor="contact-name">
                      NAME / 01 *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) => setField('name')(event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="YOUR NAME"
                    />
                    {errors.name ? (
                      <span className="field__error mono" id="contact-name-error">
                        ERR — {errors.name}
                      </span>
                    ) : null}
                  </div>

                  <div className={`field ${errors.email ? 'has-error' : ''}`}>
                    <label className="mono" htmlFor="contact-email">
                      EMAIL / 02 *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={values.email}
                      onChange={(event) => setField('email')(event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="YOU@DOMAIN.COM"
                    />
                    {errors.email ? (
                      <span className="field__error mono" id="contact-email-error">
                        ERR — {errors.email}
                      </span>
                    ) : null}
                  </div>
                </div>

                <fieldset className={`field field--intent ${errors.intent ? 'has-error' : ''}`}>
                  <legend className="mono">INTENT / 03 *</legend>
                  <div className="intent-grid">
                    {contactIntents.map((intent) => (
                      <label
                        key={intent}
                        className={`intent ${values.intent === intent ? 'is-selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="intent"
                          value={intent}
                          checked={values.intent === intent}
                          onChange={() => setField('intent')(intent)}
                          aria-describedby={errors.intent ? 'contact-intent-error' : undefined}
                        />
                        <span className="mono">{intent}</span>
                      </label>
                    ))}
                  </div>
                  {errors.intent ? (
                    <span className="field__error mono" id="contact-intent-error">
                      ERR — {errors.intent}
                    </span>
                  ) : null}
                </fieldset>

                <div className={`field field--message ${errors.message ? 'has-error' : ''}`}>
                  <label className="mono" htmlFor="contact-message">
                    MESSAGE / 04 *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={1200}
                    value={values.message}
                    onChange={(event) => setField('message')(event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="DATES, ROOM, IDEA, SIGNAL…"
                  />
                  <span className="field__count mono">{values.message.length} / 1200</span>
                  {errors.message ? (
                    <span className="field__error mono" id="contact-message-error">
                      ERR — {errors.message}
                    </span>
                  ) : null}
                </div>

                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="contact-company">Company</label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.company}
                    onChange={(event) => setField('company')(event.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn--solid contact__submit">
                  <span>COPY BRIEF &amp; OPEN INSTAGRAM</span>
                  <ArrowUpRight className="btn__arrow" />
                </button>

                <p className="mono contact__form-note">
                  NO MESSAGE IS SENT FROM THIS PAGE. NO EMAIL ADDRESS IS INVENTED. YOUR BRIEF IS
                  COPIED AND THE DM IS OPENED FOR YOU.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
