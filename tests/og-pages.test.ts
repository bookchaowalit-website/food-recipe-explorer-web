import { describe, expect, it } from "vitest";
import { recipes } from "@/lib/recipes";
import { OG_IMAGE } from "@/lib/social-card";
import { generateMetadata } from "../app/recipes/[id]/page";

describe("recipe pages share their own card", () => {
  it("gives every recipe its own Open Graph url, title and text plus the card image", async () => {
    for (const recipe of recipes) {
      const meta = await generateMetadata({ params: Promise.resolve({ id: recipe.id }) });
      expect(meta.openGraph).toMatchObject({ url: `/recipes/${recipe.id}`, title: `${recipe.name} | Recipe Explorer`, description: meta.description, images: [OG_IMAGE] });
      expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
      expect(meta.twitter).not.toHaveProperty("title");
    }
  });

  it("returns no metadata for an unknown recipe", async () => {
    expect(await generateMetadata({ params: Promise.resolve({ id: "missing" }) })).toEqual({});
  });
});
