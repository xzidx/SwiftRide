import type { ReactNode } from "react";
import { BookingProvider } from "@/components/booking/BookingProvider";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return <BookingProvider>{children}</BookingProvider>;
}
