import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecipePage } from "@/components/recipe-pages";
import { recipes } from "@/lib/recipes";
import { SITE_URL } from "@/lib/site";
import { socialCard } from "@/lib/social-card";

const CARD = socialCard(SITE_URL);

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe) return {};
  const title = `${recipe.name} | Recipe Explorer`;
  const description = `${recipe.name}: ${recipe.ingredients.length} ingredients, ${recipe.steps.length} steps, about ${recipe.time}.`;
  const url = `/recipes/${recipe.id}`;
  // Without its own openGraph a recipe would share the home page's title, text and url.
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description, siteName: "Bookchaowalit", ...CARD.openGraph },
    twitter: CARD.twitter,
  };
}

export default async function Recipe({ params }: Props) {
  const { id } = await params;
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe) notFound();
  return <RecipePage recipe={recipe} />;
}
