"use client";

import { useEffect, useState } from "react";

export default function CurrentYear() {
  const [year, setYear] = useState("");
  useEffect(() => {
    queueMicrotask(() => setYear(String(new Date().getFullYear())));
  }, []);
  return year;
}
