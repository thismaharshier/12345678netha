export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface SavedInquiry extends ContactFormValues {
  id: string;
  sentAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function nextSlideIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current + 1) % total;
}

export function prevSlideIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current - 1 + total) % total;
}

export function computeParallaxOffset(scrollY: number, factor = 0.08, maxOffset = 42): number {
  if (!Number.isFinite(scrollY) || scrollY <= 0) return 0;
  return Math.min(scrollY * factor, maxOffset);
}

export function detectSwipeDirection(
  startX: number,
  endX: number,
  threshold = 45
): 'next' | 'prev' | null {
  const diff = startX - endX;
  if (Math.abs(diff) <= threshold) return null;
  return diff > 0 ? 'next' : 'prev';
}

export function filterItemsByGroup<T extends { filterGroup: string }>(
  items: readonly T[],
  selectedGroup: string
): T[] {
  if (selectedGroup === 'All') return [...items];
  return items.filter((item) => item.filterGroup === selectedGroup);
}

export function validateContactForm(values: ContactFormValues): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 10) {
    errors.message = 'Please write a brief message (at least 10 characters).';
  }

  return errors;
}

export function isContactFormValid(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length === 0;
}

export function formatInquiryTimestamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Just now';
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
