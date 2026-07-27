export const metadata = {
  title: 'Northwind Internal Dashboard',
  description: 'Fulfilment and support operations for Northwind Commerce.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <strong>Northwind Internal</strong>
          <nav>
            <a href="/">Tickets</a>
            <a href="/reports">Reports</a>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
