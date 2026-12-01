import { BrowserRouter } from "react-router";
import { Analytics } from '@vercel/analytics/react';
import { AppRoutes } from "./routes";

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <Analytics />
    </BrowserRouter>
  );
}