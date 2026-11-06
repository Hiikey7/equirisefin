import { createFileRoute } from "@tanstack/react-router";
import { PhotoGallery } from "@/components/PhotoGallery";
import type { GalleryPhoto } from "@/lib/flagships";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — EquiRise Development Consulting Limited" },
      {
        name: "description",
        content:
          "Photographs from the Global Women Leadership Summit 2026, International Women's Day convenings, community programmes and institutional engagements by EquiRise Development Consulting Limited.",
      },
      { property: "og:title", content: "Gallery — EquiRise Development Consulting Limited" },
      { property: "og:description", content: "Moments from our platforms, programmes and engagements." },
    ],
  }),
  component: Gallery,
});

const photo = (src: string, category: string): GalleryPhoto => ({ src, alt: category, category });

const otherPhotos: GalleryPhoto[] = [
  ...[
    "/iwd2026/1000991143.jpg",
    "/iwd2026/1000991141.jpg",
    "/iwd2026/1000991140.jpg",
    "/iwd2026/1000991144.jpg",
    "/iwd2026/1.jpeg",
    "/iwd2026/3.jpeg",
    "/iwd2026/4.jpeg",
    "/iwd2026/5.jpeg",
    "/iwd2026/6.jpeg",
  ].map((s) => photo(s, "IWD 2026")),
  ...[2, 3, 4, 5, 6, 7].map((i) => photo(`/PNG/${i}.jpeg`, "IWD 2025")),
  ...[1, 2, 3, 4].map((i) => photo(`/global/${i}.jpeg`, "Global NGO Stakeholders Summit 2026")),
  ...[1, 2, 3, 4, 5].map((i) => photo(`/un/${i}.jpeg`, "UN Women")),
];

function Gallery() {
  return (
    <>
      <section className="py-16 md:py-24">
        <div className="container-x">
          <h1 className="display-lg">Programmes &amp; engagements</h1>
          <div className="mt-8">
            <PhotoGallery
              photos={otherPhotos}
              categories={["IWD 2026", "IWD 2025", "Global NGO Stakeholders Summit 2026", "UN Women"]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
