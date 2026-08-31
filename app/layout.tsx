import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Orbit Engineering Solutions | Water Treatment & Industrial Automation',
  description: "India's leading water treatment and industrial automation engineering company. Turnkey WTP, STP, RO, ETP, SCADA, PLC and IoT solutions based in Bhopal, MP.",
  openGraph: {
    title: 'Orbit Engineering Solutions | Water Treatment & Industrial Automation',
    description: "India's leading water treatment and industrial automation engineering company. Turnkey WTP, STP, RO, ETP, SCADA, PLC and IoT solutions.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orbit Engineering Solutions | Water Treatment & Industrial Automation',
    description: "India's leading water treatment and industrial automation engineering company.",
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900 antialiased selection:bg-sky-100 selection:text-sky-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
