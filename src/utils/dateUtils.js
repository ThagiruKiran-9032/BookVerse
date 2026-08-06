// Native JavaScript Date Utilities for BookVerse

/**
 * Returns the current live date formatted as "Weekday, Month Day, Year"
 * Example: "Thursday, August 6, 2026"
 */
export function getCurrentFormattedDate() {
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return new Date().toLocaleDateString('en-US', options);
}

/**
 * Formats an ISO timestamp or Date string into "Month Day, Year"
 * Example: "August 6, 2026"
 */
export function formatDate(dateInput) {
  if (!dateInput) return 'N/A';
  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return 'N/A';

  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Formats a timestamp as relative time ("Today", "Yesterday", or "Month Day, Year")
 */
export function formatRelativeDate(dateInput) {
  if (!dateInput) return 'Recently';
  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return 'Recently';

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfYesterday = new Date(startOfToday);
  startOfYesterday.setDate(startOfYesterday.getDate() - 1);

  const targetDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  if (targetDate.getTime() === startOfToday.getTime()) {
    return 'Today';
  } else if (targetDate.getTime() === startOfYesterday.getTime()) {
    return 'Yesterday';
  } else {
    return formatDate(dateInput);
  }
}
