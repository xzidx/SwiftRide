"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useState, type FormEvent, type ReactNode } from "react";

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type InfoItem = {
  label: string;
  value: string;
  href?: string;
  icon: ReactNode;
};

const emptyForm: ContactForm = { name: "", email: "", subject: "", message: "" };

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const info: InfoItem[] = [
  {
    label: "Head office",
    value: "Bahnhofstrasse 21, 8001 Zurich, Switzerland",
    icon: (
      <Icon>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
        <path d="M12 10h.01" />
      </Icon>
    ),
  },
  {
    label: "Phone",
    value: "+41 44 555 01 20",
    href: "tel:+41445550120",
    icon: (
      <Icon>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.100 9.900a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />
      </Icon>
    ),
  },
  {
    label: "Email",
    value: "hello@swiftride.ch",
    href: "mailto:hello@swiftride.ch",
    icon: (
      <Icon>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </Icon>
    ),
  },
  {
    label: "Support hours",
    value: "24/7, every day of the year",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </Icon>
    ),
  },
];

function BusIllustration() {
  return (
    <svg className="block h-auto w-full rounded-[20px] shadow-[0_8px_24px_rgba(16,42,67,0.06)]" viewBox="0 0 380 160" aria-hidden="true">
      <rect width="380" height="160" fill="#eef4fa" />
      <circle cx="314" cy="18" r="33" fill="#fff1e6" />
      <path d="M0 132 70 106v54H0Z M310 122l70-18v56h-70Z" fill="#e4e9f0" />
      <rect x="71" y="80" width="238" height="72" rx="14" fill="#eef2f7" stroke="#102a43" strokeWidth="2" />
      <rect x="83" y="71" width="214" height="42" rx="8" fill="#102a43" />
      {[90, 129, 168, 207].map((x) => (
        <rect key={x} x={x} y="77" width="33" height="25" rx="4" fill="#243b55" />
      ))}
      <rect x="246" y="77" width="44" height="25" rx="4" fill="#243b55" />
      <rect x="71" y="118" width="238" height="12" fill="#ff8a34" />
      {[123, 257].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="154" r="16" fill="#102a43" />
          <circle cx={cx} cy="154" r="7" fill="#627d98" />
        </g>
      ))}
    </svg>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [sent, setSent] = useState(false);

  const update = (key: keyof ContactForm, value: string) => {
    setSent(false);
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send `form` to your API here. Nothing is sent yet.
    console.log(form);
    setForm(emptyForm);
    setSent(true);
  };

  const field = (
    key: keyof ContactForm,
    label: string,
    placeholder: string,
    type = "text",
  ) => (
    <label className="flex w-full flex-col gap-2.5 text-sm/[1.21] font-semibold">
      <span>
        {label} <em className="not-italic text-[#c2410c]">*</em>
      </span>
      {key === "message" ? (
        <textarea
          className="w-full rounded-2xl border border-[#e4e9f0] bg-white px-[15px] text-sm/[1.21] font-normal text-[#102a43] placeholder:text-[#829ab1] focus:outline-2 focus:outline-offset-1 focus:outline-[#ff8a34] h-[120px] resize-y pt-[15px]"
          name={key}
          required
          placeholder={placeholder}
          value={form[key]}
          onChange={(e) => update(key, e.target.value)}
        />
      ) : (
        <input
          className="w-full rounded-2xl border border-[#e4e9f0] bg-white px-[15px] text-sm/[1.21] font-normal text-[#102a43] placeholder:text-[#829ab1] focus:outline-2 focus:outline-offset-1 focus:outline-[#ff8a34] h-12"
          name={key}
          type={type}
          required
          placeholder={placeholder}
          value={form[key]}
          onChange={(e) => update(key, e.target.value)}
        />
      )}
    </label>
  );

  return (
    <>
      <Navbar />
      <main className="bg-white px-6 leading-[1.21] text-[#102a43] font-['Inter',system-ui,sans-serif] pt-[60px] pb-20">
        <header className="mb-12 text-center">
          <p className="inline-block rounded-full bg-[#fff1e6] px-3 py-1 text-xs font-semibold uppercase leading-4 text-[#c2410c]">Contact</p>
          <h1 className="mt-3.5 text-4xl font-extrabold leading-tight tracking-tight font-['Plus_Jakarta_Sans',Inter,system-ui,sans-serif]">We&apos;re here to help</h1>
          <p className="mt-3 text-base/[1.21] text-[#627d98]">
            Questions, feedback, or a tricky booking — our team is one message away.
          </p>
        </header>

        <div className="mx-auto grid max-w-[1216px] grid-cols-1 gap-6 min-[861px]:grid-cols-[minmax(0,2.14fr)_minmax(0,1fr)]">
          <form className="rounded-[20px] border border-[#e4e9f0] bg-white shadow-[0_8px_24px_rgba(16,42,67,0.06)] flex flex-col items-start gap-5 p-5 sm:p-8" onSubmit={handleSubmit}>
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              {field("name", "Your name", "Alex Morgan")}
              {field("email", "Email address", "you@example.com", "email")}
            </div>
            {field("subject", "Subject", "How can we help?")}
            {field("message", "Message", "Tell us more...")}
            <button type="submit" className="-mt-0.5 h-[50px] cursor-pointer rounded-2xl bg-[#ff8a34] px-5 text-sm/[1.21] font-semibold text-white hover:bg-[#f27a20]">Send message</button>
            {sent && <p role="status">Thanks, your message is ready to be sent.</p>}
          </form>

          <aside className="flex flex-col gap-[15px]">
            {info.map((item) => (
              <div className="rounded-[20px] border border-[#e4e9f0] bg-white shadow-[0_8px_24px_rgba(16,42,67,0.06)] flex min-h-[78px] items-center gap-3 px-4 py-3.5" key={item.label}>
                <span className="grid size-12 flex-none place-items-center rounded-[14px] bg-[#fff1e6] text-[#c2410c]">{item.icon}</span>
                <div>
                  <p className="text-[11px] font-semibold uppercase leading-4 text-[#627d98]">{item.label}</p>
                  {item.href ? (
                    <a className="mt-0.5 block text-sm font-semibold leading-[19px]" href={item.href}>{item.value}</a>
                  ) : (
                    <p className="mt-0.5 block text-sm font-semibold leading-[19px]">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
            <BusIllustration />
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
