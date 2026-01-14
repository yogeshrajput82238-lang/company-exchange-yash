import "./globals.css";
import { Providers } from "../store/Providers";

export const metadata = {
  title: "Company Exchange",
  description: "Next.js + Redux setup",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
