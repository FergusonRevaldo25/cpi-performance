import PageHero from "@/components/PageHero";
import VideoGallery from "@/components/VideoGallery";
export const metadata = { title: "Videos | CPI" };
export default function Videos() {
  return (
    <main>
      <PageHero tag="Watch" title="CPI in action."><p>Dyno pulls, builds and launches. Tap a clip to watch with sound.</p></PageHero>
      <section><div className="wrap"><VideoGallery /></div></section>
    </main>
  );
}
