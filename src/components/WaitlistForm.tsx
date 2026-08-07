import { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { submitToFormspree } from '@/lib/formspree';

interface WaitlistFormProps {
  compact?: boolean;
}

export default function WaitlistForm({ compact = false }: WaitlistFormProps) {
  const [formData, setFormData] = useState({ name: '', email: '', founding: true });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitting(true);
    try {
      await submitToFormspree('Waitlist Form', formData);
      setSubmitted(true);
    } catch {
      alert('Something went wrong joining the waitlist. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className={`text-center ${compact ? 'py-8' : 'py-14'}`}>
        <CheckCircle2 className="w-14 h-14 text-mosaic-green mx-auto mb-4" />
        <h3 className="font-display text-2xl font-semibold text-mosaic-purple mb-2">You're on the list!</h3>
        <p className="text-mosaic-charcoal/60 max-w-sm mx-auto">
          Thank you for joining, {formData.name.split(' ')[0]}. We'll be in touch as The Human Mosaic comes to life.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-mosaic-orange font-display text-sm font-semibold tracking-wide hover:underline"
        >
          Sign up another person
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-mosaic-charcoal/60 text-sm mb-2 block">Your Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-white border border-mosaic-purple/15 text-mosaic-charcoal rounded-xl px-4 py-3 focus:border-mosaic-orange focus:outline-none transition-colors"
            placeholder="Jordan Rivera"
          />
        </div>
        <div>
          <label className="text-mosaic-charcoal/60 text-sm mb-2 block">Email Address *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-white border border-mosaic-purple/15 text-mosaic-charcoal rounded-xl px-4 py-3 focus:border-mosaic-orange focus:outline-none transition-colors"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <label className="flex items-start gap-3 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={formData.founding}
          onChange={(e) => setFormData({ ...formData, founding: e.target.checked })}
          className="mt-1 w-4 h-4 accent-mosaic-orange"
        />
        <span className="text-sm text-mosaic-charcoal/70">
          Count me in as a <strong className="text-mosaic-purple">founding member</strong> — I want early access
          and a voice in shaping the community.
        </span>
      </label>
      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 bg-mosaic-orange hover:bg-mosaic-orange-light text-white px-8 py-4 rounded-full font-display text-sm font-semibold tracking-wide transition-all duration-300 disabled:opacity-50"
      >
        <Sparkles className="w-4 h-4" />
        {submitting ? 'Joining...' : 'Join the Waitlist'}
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
