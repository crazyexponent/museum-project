import DiscoverySection from "@/features/landing/DiscoverySection";
import FeaturedArtifacts from "@/features/landing/FeaturedArtifacts";
import GalleryShowcase from "@/features/landing/GalleryShowcase";
import Hero from "@/features/landing/Hero";
import MuseumIntro from "@/features/intro/MuseumIntro";
import { getAllArtifacts } from "@/lib/artifacts";
import { GALLERY_LIST } from "@/lib/galleries";

export default async function HomePage() {
  const artifacts = await getAllArtifacts();
  const featured = artifacts.filter((artifact) => artifact.featured).slice(0, 6);
  const heroArtifact = featured[0] ?? artifacts[0];
  const spotlight = featured[2] ?? artifacts[0];

  return (
    <>
      <MuseumIntro />
      <Hero
        artifact={heroArtifact}
        artifactCount={artifacts.length}
        galleryCount={GALLERY_LIST.length}
      />
      <FeaturedArtifacts artifacts={featured} />
      <GalleryShowcase artifacts={artifacts} />
      <DiscoverySection spotlight={spotlight} />
    </>
  );
}
