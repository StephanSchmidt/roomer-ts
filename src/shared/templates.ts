export function layout(title: string, content: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${escapeHtml(title)}</title>
  <script src="https://unpkg.com/htmx.org@2.0.4"></script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f5f5f5; color: #333; padding: 20px; }
    h1 { margin-bottom: 20px; }
    nav { margin-bottom: 20px; }
    nav a { margin-right: 16px; color: #2563eb; text-decoration: none; }
    nav a:hover { text-decoration: underline; }
    table { border-collapse: collapse; width: 100%; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    th, td { border: 1px solid #e5e7eb; padding: 8px 12px; text-align: left; vertical-align: top; min-width: 150px; }
    th { background: #f9fafb; font-weight: 600; }
    .time-col { width: 80px; min-width: 80px; font-weight: 500; background: #f9fafb; }
    .book-link { color: #2563eb; cursor: pointer; font-size: 0.9em; }
    .book-link:hover { text-decoration: underline; }
    .booked { background: #dbeafe; border-radius: 4px; padding: 4px 6px; font-size: 0.85em; }
    .booked .subject { font-weight: 600; }
    .booked .booker { color: #6b7280; }
    .cancel-btn { background: #ef4444; color: white; border: none; padding: 2px 8px; border-radius: 3px; cursor: pointer; font-size: 0.8em; margin-top: 4px; }
    .cancel-btn:hover { background: #dc2626; }
    form.booking-form { display: flex; flex-direction: column; gap: 4px; }
    form.booking-form input { padding: 4px 6px; border: 1px solid #d1d5db; border-radius: 3px; font-size: 0.85em; }
    form.booking-form button { background: #2563eb; color: white; border: none; padding: 4px 8px; border-radius: 3px; cursor: pointer; font-size: 0.85em; }
    form.booking-form button:hover { background: #1d4ed8; }
    .date-picker { margin-bottom: 16px; }
    .date-picker input { padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 4px; font-size: 1em; }
    .pod-form { margin-top: 20px; display: flex; gap: 8px; align-items: center; }
    .pod-form input { padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 4px; }
    .pod-form button { background: #2563eb; color: white; border: none; padding: 6px 16px; border-radius: 4px; cursor: pointer; }
    .error { color: #ef4444; margin-bottom: 10px; }
  </style>
</head>
<body>
  <nav>
    <a href="/">Bookings</a>
    <a href="/pods">Manage Pods</a>
  </nav>
  ${content}
</body>
</html>`;
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
