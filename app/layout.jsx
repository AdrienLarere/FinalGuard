import './globals.css';

export const metadata = {
  title: 'FinalGuard — The final check before you file',
  description: 'FinalGuard breaks a legal document into individual claims and routes each to a specialist verifier.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
