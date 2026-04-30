export const formatDateTime = (dateTime?: string) => {
  if (!dateTime) return '';

  const date = new Date(dateTime);

  return {
    date: date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
    time: date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
};