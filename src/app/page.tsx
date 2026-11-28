import { notFound } from "next/navigation";
import Template from "../components/Template";
import { getUserBySlug } from "../data/users";

export default function Home() {
  const invitation = getUserBySlug("tabish-dehlvi-6");
  if (!invitation) notFound();

  return <Template data={invitation} />;
}
