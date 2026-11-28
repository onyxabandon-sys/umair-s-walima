import { notFound } from "next/navigation";
import { getUserBySlug, getAllSlugs } from "../../../data/users";
import { getTemplate } from "../../../data/templates";
import Template from "@/components/Template";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = getUserBySlug(slug);
  if (!user) return { title: "Not Found" };
  return {
    title: `${user.groom.name} & ${user.bride.name} — Wedding Invitation`,
    description: `Join ${user.groom.name} and ${user.bride.name} for their wedding celebration`,
  };
}

export default async function InvitationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = getUserBySlug(slug);

  if (!user) {
    notFound();
  }

  const template = getTemplate(user.template);
  if (!template) {
    notFound();
  }

  return <Template data={user} />;
}
