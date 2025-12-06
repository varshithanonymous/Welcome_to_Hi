
import './globals.css';

export const metadata = {
  title: 'Welcome to Hi',
  description: 'Discover simplicity and connection through our innovative solutions.',
  keywords: ["technology", "connection", "simplicity", "innovative solutions"],
  openGraph: {
    title: 'Welcome to Hi',
    description: 'Discover simplicity and connection through our innovative solutions.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
