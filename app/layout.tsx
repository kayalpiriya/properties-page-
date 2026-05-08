// import './globals.css';
// import { Lexend } from 'next/font/google'; // Font import

// const lexend = Lexend({ 
//   subsets: ['latin'],
//   weight: ['400', '600', '700'],
//   variable: '--font-lexend', // CSS variable-ah set pannidalam
// });

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en" className={lexend.variable}> 
//       <body className={lexend.className}>
//         {children}
//       </body>
//     </html>
//   );
// }


import './globals.css';
import { Lexend, Montserrat, Open_Sans } from 'next/font/google'; // Puthiya fonts import

const lexend = Lexend({ 
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-lexend',
});

// Search bar labels-kaga
const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-open-sans',
});

// Search button-kaga
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-montserrat',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lexend.variable} ${openSans.variable} ${montserrat.variable}`}> 
      <body className={lexend.className}>
        {children}
      </body>
    </html>
  );
}