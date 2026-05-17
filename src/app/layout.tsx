import '../styles/index.css';
import { PreloadingScreen } from './components/PreloadingScreen';

export const metadata = {
  title: 'JG University — Excellence by Choice | Best University in Ahmedabad',
  description: 'JG University, Ahmedabad — industry-integrated, innovation-driven education since 2019. 15,000+ students, 95% placement rate, A+ NAAC rating.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <PreloadingScreen />
        {children}
      </body>
    </html>
  );
}
