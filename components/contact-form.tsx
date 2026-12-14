'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

const initialState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  website: '',
  service: 'Not Sure Yet',
  goal: '',
  message: '',
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) nextErrors.email = 'Please enter your work email.';
    if (!form.goal.trim()) nextErrors.goal = 'Please tell us your business goal.';
    if (!form.message.trim()) nextErrors.message = 'Please add a short project message.';

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setForm(initialState);
    setErrors({});
  };

  return (
    <form className="rounded-[24px] border border-white/10 bg-[#0d1110] p-6 md:p-8" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-secondary">Name</label>
          <input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#090c0b] px-4 py-3 text-white outline-none transition focus:border-emerald-500" aria-invalid={Boolean(errors.name)} />
          {errors.name ? <p className="mt-2 text-sm text-red-300">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-secondary">Work Email</label>
          <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#090c0b] px-4 py-3 text-white outline-none transition focus:border-emerald-500" aria-invalid={Boolean(errors.email)} />
          {errors.email ? <p className="mt-2 text-sm text-red-300">{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm text-secondary">Phone</label>
          <input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#090c0b] px-4 py-3 text-white outline-none transition focus:border-emerald-500" />
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-sm text-secondary">Company</label>
          <input id="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#090c0b] px-4 py-3 text-white outline-none transition focus:border-emerald-500" />
        </div>
        <div>
          <label htmlFor="website" className="mb-2 block text-sm text-secondary">Website</label>
          <input id="website" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#090c0b] px-4 py-3 text-white outline-none transition focus:border-emerald-500" />
        </div>
        <div>
          <label htmlFor="service" className="mb-2 block text-sm text-secondary">Service Required</label>
          <select id="service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#090c0b] px-4 py-3 text-white outline-none transition focus:border-emerald-500">
            <option>Website Development</option>
            <option>Digital Marketing</option>
            <option>AI Automation</option>
            <option>WhatsApp Automation</option>
            <option>Lead Generation &amp; Sales Automation</option>
            <option>Software Development</option>
            <option>App Development</option>
            <option>Not Sure Yet</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="goal" className="mb-2 block text-sm text-secondary">Business Goal</label>
          <input id="goal" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#090c0b] px-4 py-3 text-white outline-none transition focus:border-emerald-500" aria-invalid={Boolean(errors.goal)} />
          {errors.goal ? <p className="mt-2 text-sm text-red-300">{errors.goal}</p> : null}
        </div>
        <div className="md:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm text-secondary">Message</label>
          <textarea id="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#090c0b] px-4 py-3 text-white outline-none transition focus:border-emerald-500" aria-invalid={Boolean(errors.message)} />
          {errors.message ? <p className="mt-2 text-sm text-red-300">{errors.message}</p> : null}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Start a Conversation'}
        </Button>
        {isSubmitted ? <p className="text-sm text-emerald-300">Your message has been captured and is ready for backend integration.</p> : null}
      </div>
    </form>
  );
}
