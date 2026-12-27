import React, { useState } from 'react';
import { Check, Download, Github, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import {
  formatInquiryTimestamp,
  isContactFormValid,
  validateContactForm,
  type ContactFormValues,
  type ContactValidationErrors,
  type SavedInquiry,
} from '../utils/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md no-print"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl rounded-[28px] bg-white text-[#1D1D1F] p-7 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          aria-label="Close project details"
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] flex items-center justify-center text-[#1D1D1F] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-xs font-medium text-[#0071E3]">
          {project.category || project.eyebrow || 'Case Study'}
        </p>
        <h3
          id="project-modal-title"
          className="display-tight mt-1.5 text-3xl sm:text-4xl font-semibold pr-10"
        >
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#6E6E73] tabular-nums">
          {project.role} · {project.year}
        </p>

        <p className="mt-6 text-base leading-relaxed text-[#1D1D1F]/90">{project.description}</p>

        <div className="mt-6 pt-5 border-t border-black/[0.08]">
          <h4 className="text-xs font-semibold text-[#6E6E73] mb-3">Key Highlights</h4>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm font-medium text-[#1D1D1F]">
            {project.metrics.map((metric) => (
              <li key={metric} className="rounded-xl bg-[#F5F5F7] px-3.5 py-3 text-center">
                {metric}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 text-sm text-[#6E6E73]">
          <span className="font-medium text-[#1D1D1F]">Stack: </span>
          {project.stack.join(' · ')}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-sm font-medium text-[#1D1D1F] transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href={project.githubUrl || PORTFOLIO_DATA.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-sm font-medium text-white transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>View on GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
}

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onPrint: () => void;
}

export function ResumeModal({ open, onClose, onPrint }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md print-resume"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-[28px] bg-white text-[#1D1D1F] p-7 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto print-resume-card"
      >
        <button
          type="button"
          aria-label="Close resume preview"
          onClick={onClose}
          className="no-print absolute top-5 right-5 w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] flex items-center justify-center text-[#1D1D1F] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="border-b border-[#D2D2D7] pb-5 pr-10">
          <h3 id="resume-modal-title" className="display-tight text-2xl sm:text-3xl font-semibold">
            {PORTFOLIO_DATA.fullName}
          </h3>
          <p className="text-sm text-[#6E6E73] mt-1">
            {PORTFOLIO_DATA.role} · {PORTFOLIO_DATA.location}
          </p>
          <p className="text-xs text-[#0071E3] mt-1">
            github.com/thismaharshier · {PORTFOLIO_DATA.email}
          </p>
        </div>

        <div className="py-6 space-y-6 text-sm">
          <div>
            <h4 className="font-semibold text-xs text-[#0071E3] mb-3">Education</h4>
            <div className="space-y-3">
              {PORTFOLIO_DATA.education.map((edu) => (
                <div key={edu.degree} className="flex flex-wrap justify-between gap-1">
                  <div>
                    <span className="font-medium text-[#1D1D1F]">{edu.degree}</span>
                    <span className="text-[#6E6E73]"> — {edu.institution}</span>
                  </div>
                  <span className="text-[#6E6E73] font-medium tabular-nums">{edu.score}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-xs text-[#0071E3] mb-3">Key Projects</h4>
            <div className="space-y-3">
              {PORTFOLIO_DATA.featuredProjects.map((proj) => (
                <div key={proj.id}>
                  <div className="font-medium text-[#1D1D1F]">{proj.title}</div>
                  <p className="text-[#6E6E73] text-xs mt-1 leading-relaxed">{proj.description}</p>
                </div>
              ))}
              {PORTFOLIO_DATA.bentoItems.slice(0, 2).map((proj) => (
                <div key={proj.id}>
                  <div className="font-medium text-[#1D1D1F]">{proj.title}</div>
                  <p className="text-[#6E6E73] text-xs mt-1 leading-relaxed">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-xs text-[#0071E3] mb-3">
              Experience &amp; Activities
            </h4>
            <div className="space-y-3">
              {PORTFOLIO_DATA.activities.map((act) => (
                <div key={act.role}>
                  <div className="flex flex-wrap justify-between gap-1 font-medium text-[#1D1D1F]">
                    <span>
                      {act.role} — {act.org}
                    </span>
                    <span className="text-[#6E6E73]">{act.period}</span>
                  </div>
                  <p className="text-[#6E6E73] text-xs mt-1 leading-relaxed">{act.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-xs text-[#0071E3] mb-2">Technical Skills</h4>
            <p className="text-xs text-[#1D1D1F] leading-relaxed">
              {PORTFOLIO_DATA.skills.map((s) => `${s.name} (${s.level})`).join(' · ')}
            </p>
          </div>
        </div>

        <div className="no-print pt-4 border-t border-[#D2D2D7] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-sm font-medium text-[#1D1D1F] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  savedInquiries: SavedInquiry[];
  onSubmitInquiry: (values: ContactFormValues) => void;
}

export function ContactModal({
  open,
  onClose,
  savedInquiries,
  onSubmitInquiry,
}: ContactModalProps) {
  const [values, setValues] = useState<ContactFormValues>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (!isContactFormValid(validationErrors)) return;

    onSubmitInquiry({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });
    setValues({ name: '', email: '', message: '' });
    setSubmitted(true);
  };

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md no-print"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-[28px] bg-white text-[#1D1D1F] p-7 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          aria-label="Close contact dialog"
          onClick={handleClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] flex items-center justify-center text-[#1D1D1F] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 id="contact-modal-title" className="display-tight text-2xl font-semibold pr-10">
          Start a conversation.
        </h3>
        <p className="text-sm text-[#6E6E73] mt-1">
          Reach out about internships, hackathons, or collaborative AI projects.
        </p>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-700 flex items-center justify-center mx-auto mb-3">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-base font-semibold text-[#1D1D1F]">Message saved in your browser.</p>
            <p className="text-xs text-[#6E6E73] mt-1.5 leading-relaxed">
              This portfolio is static, so your draft note is stored locally for reference. You can
              also reach out via GitHub or email.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-sm font-medium text-[#1D1D1F] cursor-pointer"
              >
                Send Another
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-sm font-medium text-white cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={values.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Asha Rao"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#0071E3] focus:bg-white outline-none text-sm transition-colors"
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1 text-xs text-red-600">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="asha@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#0071E3] focus:bg-white outline-none text-sm transition-colors"
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1 text-xs text-red-600">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder="Let's build something useful together..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#0071E3] focus:bg-white outline-none text-sm transition-colors resize-none"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1 text-xs text-red-600">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        )}

        {savedInquiries.length > 0 && (
          <div className="mt-6 pt-4 border-t border-black/[0.08]">
            <p className="text-xs font-medium text-[#6E6E73] mb-2 tabular-nums">
              Recent messages saved locally ({savedInquiries.length})
            </p>
            <ul className="space-y-2 max-h-28 overflow-y-auto">
              {savedInquiries.slice(0, 3).map((item) => (
                <li key={item.id} className="text-xs text-[#1D1D1F] bg-[#F5F5F7] rounded-xl p-2.5">
                  <div className="flex items-center justify-between gap-2 font-medium">
                    <span className="truncate">{item.name}</span>
                    <span className="text-[11px] text-[#6E6E73] shrink-0">
                      {formatInquiryTimestamp(item.sentAt)}
                    </span>
                  </div>
                  <p className="text-[#6E6E73] truncate mt-0.5">{item.message}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
