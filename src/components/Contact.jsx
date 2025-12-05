import { socials } from '../data';
import Icon from './Icon';

export default function Contact() {
  return (
    <div className="reveal space-y-6" data-reveal>
      <p className="text-sm uppercase tracking-[0.2em] text-neon-cyan">Contact</p>
      <h2 className="font-display text-3xl sm:text-4xl">Let’s collaborate</h2>
      <p className="max-w-2xl text-muted">
        Have a project in mind, need a design system partner, or want to talk about performance and accessibility? Drop a note—responses within 24h.
      </p>
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <form
          className="glass grid gap-4 p-6"
          onSubmit={e => {
            e.preventDefault();
            alert('This is a static demo. Wire up your backend or service to submit.');
          }}
          aria-label="Contact form"
        >
          <label className="space-y-2">
            <span className="text-sm text-muted">Name</span>
            <input
              type="text"
              name="name"
              required
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-neon-cyan"
              aria-required="true"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm text-muted">Email</span>
            <input
              type="email"
              name="email"
              required
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-neon-cyan"
              aria-required="true"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm text-muted">Project details</span>
            <textarea
              name="message"
              rows="4"
              required
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-neon-cyan"
              aria-required="true"
            />
          </label>
          <button type="submit" className="btn w-fit">
            Send message
          </button>
          <p className="text-sm text-muted">No backend connected; replace alert with your submission handler.</p>
        </form>
        <div className="space-y-4">
          <div className="glass p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-neon-cyan">Social</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {socials.map(item => (
                <a
                  key={item.name}
                  href={item.href}
                  className="icon-btn"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                >
                  <Icon name={item.icon} />
                </a>
              ))}
            </div>
          </div>
          <div className="glass p-5">
            <p className="text-sm text-muted">Availability</p>
            <p className="text-lg font-semibold">Taking on limited new projects for Q4.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

