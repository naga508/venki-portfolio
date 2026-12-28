import './globals.css';

export const metadata = {
  title: 'Naga Venkat Marneni — AI/ML Engineer',
  description:
    'Naga Venkat Marneni — AI/ML engineer building LLM agents, RAG systems, and ML pipelines in production.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
