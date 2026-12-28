
import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Sidebar>
      <div className="min-h-screen px-5 py-7 md:px-8 md:py-9 lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-[1500px]">
          {children}
        </div>
      </div>
    </Sidebar>
  );
}
