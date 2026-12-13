import { useFormik } from 'formik'
import * as Yup from 'yup'
import emailjs from 'emailjs-com'
import SectionHeading from '../../shared/components/SectionHeading'
import { profile } from '../shell/data/profile'

const SERVICE_ID = 'service_w1k9dbv'
const TEMPLATE_ID = 'template_8919lfp'
const USER_ID = 'pIudS756R9EQNHk3d'

const fields = [
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { id: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
]

export default function ContactPage() {
  const formik = useFormik({
    initialValues: { name: '', email: '', subject: '', message: '' },
    validationSchema: Yup.object({
      name: Yup.string().max(50, 'Must be 50 characters or less').required('Required'),
      email: Yup.string().email('Invalid email address').required('Required'),
      subject: Yup.string().max(100, 'Must be 100 characters or less').required('Required'),
      message: Yup.string().min(10, 'Must be at least 10 characters').required('Required'),
    }),
    onSubmit: (values, { resetForm, setSubmitting, setStatus }) => {
      setStatus(null)
      emailjs
        .send(SERVICE_ID, TEMPLATE_ID, values, USER_ID)
        .then(() => {
          setStatus({ success: 'Message sent. I will get back to you.' })
          resetForm()
          setSubmitting(false)
        })
        .catch(() => {
          setStatus({ error: 'The message did not send. Try again, or email me directly.' })
          setSubmitting(false)
        })
    },
  })

  return (
    <section>
      <SectionHeading eyebrow="Contact" title="Tell me what you need built.">
        <p>
          Roles, freelance work, or a course question. Write here, or reach me directly by email, phone, GitHub, or
          LinkedIn.
        </p>
      </SectionHeading>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <ul className="space-y-3 text-sm">
          <li>
            <a className="text-cream underline decoration-gold/50 underline-offset-4" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <a className="text-cream underline decoration-gold/50 underline-offset-4" href={profile.phoneHref}>
              {profile.phone}
            </a>
          </li>
          <li>
            <a
              className="text-cream underline decoration-gold/50 underline-offset-4"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              className="text-cream underline decoration-gold/50 underline-offset-4"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li className="pt-2 text-mist">{profile.location}</li>
        </ul>

        <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
          {fields.map((field) => {
            const error = formik.touched[field.id] && formik.errors[field.id]
            return (
              <div key={field.id}>
                <label htmlFor={field.id} className="mb-1.5 block text-sm font-medium text-cream">
                  {field.label}
                </label>
                <input
                  id={field.id}
                  name={field.id}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  aria-invalid={error ? 'true' : 'false'}
                  className={`w-full rounded-2xl border bg-canvas px-4 py-3 text-cream outline-none transition placeholder:text-mist/60 focus:border-gold ${
                    error ? 'border-red-400' : 'border-line'
                  }`}
                  {...formik.getFieldProps(field.id)}
                />
                {error ? <p className="mt-1 text-sm text-red-300">{formik.errors[field.id]}</p> : null}
              </div>
            )
          })}

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-cream">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              aria-invalid={formik.touched.message && formik.errors.message ? 'true' : 'false'}
              className={`w-full resize-y rounded-2xl border bg-canvas px-4 py-3 text-cream outline-none transition focus:border-gold ${
                formik.touched.message && formik.errors.message ? 'border-red-400' : 'border-line'
              }`}
              {...formik.getFieldProps('message')}
            />
            {formik.touched.message && formik.errors.message ? (
              <p className="mt-1 text-sm text-red-300">{formik.errors.message}</p>
            ) : null}
          </div>

          {formik.status?.success ? (
            <p className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
              {formik.status.success}
            </p>
          ) : null}
          {formik.status?.error ? (
            <p className="rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {formik.status.error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-canvas disabled:opacity-60"
          >
            {formik.isSubmitting ? 'Sending...' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  )
}
