import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Инклюзивная образовательная платформа',
  description: 'Платформа с адаптивным интерфейсом для детей с особыми образовательными потребностями.',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
