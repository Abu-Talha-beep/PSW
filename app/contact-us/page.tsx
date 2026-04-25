'use client';

import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Loader2, CheckCircle } from 'lucide-react';

export default function ContactUsPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General Enquiry', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await res.json().catch(() => null)) as { success?: boolean; error?: string } | null;

      if (!res.ok) {
        setError(data?.error || 'Failed to send message. Please try again.');
        return;
      }

      setSent(true);
      setForm({ name: '', email: '', subject: 'General Enquiry', message: '' });
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="font-[var(--font-heading)] text-4xl md:text-5xl font-bold text-primary uppercase">Contact Us</h1>
        <p className="text-muted mt-3 max-w-xl mx-auto">Have a question about an order, custom kit, or anything else? We&apos;re here to help.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Cards */}
        <div className="space-y-4">
          {[
            { icon: Mail, title: 'Email', detail: 'talhamian853@gmail.com', sub: 'We reply within 24 hours' },
            { icon: Phone, title: 'Phone', detail: '+923438497877', sub: 'Mon-Fri, 9am-5pm' },
            { icon: MapPin, title: 'Address', detail: 'Premium Sports Wear HQ', sub: 'Pakistan' },
            { icon: Clock, title: 'Business Hours', detail: 'Mon-Fri: 9am - 5pm', sub: 'Weekends: Closed' },
          ].map(({ icon: Icon, title, detail, sub }) => (
            <div key={title} className="bg-surface rounded-2xl border border-border-light p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">{title}</h3>
                <p className="text-sm text-foreground mt-0.5">{detail}</p>
                <p className="text-xs text-muted mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-surface rounded-2xl border border-border-light p-8">
          <h2 className="font-[var(--font-heading)] text-2xl font-bold text-primary uppercase mb-6">Send us a message</h2>

          {sent ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Message Sent!</h3>
              <p className="text-sm text-muted mb-6 max-w-sm">
                Thank you for reaching out. We&apos;ll get back to you within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-6 py-2.5 border border-border text-sm font-semibold rounded-xl hover:bg-surface-alt transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-surface-alt rounded-xl border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-surface-alt rounded-xl border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none text-sm"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Subject</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-surface-alt rounded-xl border border-border focus:border-accent outline-none text-sm"
                >
                  <option>General Enquiry</option>
                  <option>Order Query</option>
                  <option>Custom Kit Request</option>
                  <option>Returns &amp; Refunds</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Message *</label>
                <textarea
                  rows={6}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-surface-alt rounded-xl border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none text-sm resize-none"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="px-8 py-3.5 bg-accent text-white font-[var(--font-heading)] font-bold uppercase rounded-xl hover:bg-accent-dark transition-colors flex items-center gap-2 disabled:opacity-60"
              >
                {sending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
