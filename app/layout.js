import "./globals.css";

export const metadata = {
  title: "PayFlow",
  description: "UPI Web App Development",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </head>
      <body>{children}</body>
    </html>
  );
}