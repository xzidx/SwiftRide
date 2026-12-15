import { redirect } from "next/navigation";

export default function Home() {
  redirect("/customer/find-bus");
}