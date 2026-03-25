import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';

const services = [
  'Full-Stack Web Development',
  'Mobile App Development (Flutter)',
  'UI/UX Design',
  'Design System',
  'Automation & Tooling',
  'Odoo / ERP Development',
  'Consultation',
  'Other',
];

const budgets = [
  'Under ₱10,000',
  '₱10,000 – ₱30,000',
  '₱30,000 – ₱50,000',
  '₱50,000+',
  "Let's discuss",
];

const empty = { name: '', email: '', service: '', budget: '', message: '' };

const ContactModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setForm(empty);
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${form.service || 'General'} — ${form.name}`);
    const body = encodeURIComponent(
      `Hi JD,\n\nName: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nBudget: ${form.budget || 'Not specified'}\n\n${form.message}\n\nSent via portfolio contact form.`
    );
    window.location.href = `mailto:diazjandexter@gmail.com?subject=${subject}&body=${body}`;
    onClose();
  };

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-text-dark/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-8 pt-8 pb-6 border-b border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full text-text-dark/40 hover:text-text-dark hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <i className="fas fa-times text-sm"></i>
          </button>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-primary-blue font-montserrat mb-1">
            Work with me
          </p>
          <h2 id="contact-modal-title" className="text-2xl font-bold text-text-dark font-poppins">
            Let's build something great.
          </h2>
          <p className="text-sm text-text-dark/60 font-montserrat mt-1">
            Fill this out and I'll get back to you within ~2 hours.
          </p>
        </div>

        {/* Form */}
        <div className="overflow-y-auto px-8 py-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cm-name" className="text-xs font-semibold font-montserrat text-text-dark uppercase tracking-widest">
                  Your name <span className="text-primary-blue">*</span>
                </label>
                <input
                  id="cm-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jan Dela Cruz"
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-montserrat text-text-dark placeholder:text-text-dark/30 focus:outline-none focus:border-primary-blue focus:bg-white transition"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cm-email" className="text-xs font-semibold font-montserrat text-text-dark uppercase tracking-widest">
                  Email <span className="text-primary-blue">*</span>
                </label>
                <input
                  id="cm-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@email.com"
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-montserrat text-text-dark placeholder:text-text-dark/30 focus:outline-none focus:border-primary-blue focus:bg-white transition"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="cm-service" className="text-xs font-semibold font-montserrat text-text-dark uppercase tracking-widest">
                What do you need? <span className="text-primary-blue">*</span>
              </label>
              <select
                id="cm-service"
                name="service"
                required
                value={form.service}
                onChange={handleChange}
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-montserrat text-text-dark focus:outline-none focus:border-primary-blue focus:bg-white transition appearance-none"
              >
                <option value="" disabled>Select a service...</option>
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="cm-budget" className="text-xs font-semibold font-montserrat text-text-dark uppercase tracking-widest">
                Budget range <span className="text-text-dark/30 font-normal normal-case tracking-normal">(optional)</span>
              </label>
              <select
                id="cm-budget"
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-montserrat text-text-dark focus:outline-none focus:border-primary-blue focus:bg-white transition appearance-none"
              >
                <option value="">Prefer not to say</option>
                {budgets.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="cm-message" className="text-xs font-semibold font-montserrat text-text-dark uppercase tracking-widest">
                Tell me about your project <span className="text-primary-blue">*</span>
              </label>
              <textarea
                id="cm-message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder={`Describe what you're building or need help with. The more detail, the better — things like:\n• What's the goal or problem you're solving?\n• Do you have a deadline or timeline in mind?\n• Any tech preferences or existing systems to integrate with?`}
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-montserrat text-text-dark placeholder:text-text-dark/30 focus:outline-none focus:border-primary-blue focus:bg-white transition resize-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-blue text-white font-montserrat text-sm font-semibold uppercase tracking-[0.3em] px-6 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary-blue/20 mt-1"
            >
              Send Inquiry
              <i className="fas fa-paper-plane text-xs"></i>
            </button>

            <p className="text-xs text-text-dark/40 font-montserrat text-center -mt-1">
              This opens your email client with everything pre-filled.
            </p>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ContactModal;
