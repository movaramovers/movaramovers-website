import { Reveal } from "./Reveal";
import moversImage1 from "@/assets/movers-image-1.jpeg";
import moversImage2 from "@/assets/movers-image-2.jpeg";
import moversImage3 from "@/assets/movers-image-3.jpeg";
import moversImage4 from "@/assets/movers-image-4.jpeg";

const photos = [
  {
    src: moversImage2,
    alt: "Furniture wrapped and packed in a living room before a move",
    caption: "Packed in the home",
    width: 1280,
    height: 747,
  },
  {
    src: moversImage3,
    alt: "Sofas, chairs and mattresses wrapped for protection",
    caption: "Furniture fully wrapped",
    width: 1280,
    height: 960,
  },
  {
    src: moversImage1,
    alt: "Packed sofas, TV and boxes labeled for moving and storage",
    caption: "Labeled and ready",
    width: 1080,
    height: 608,
  },
  {
    src: moversImage4,
    alt: "Moving truck loaded with wrapped furniture and boxes",
    caption: "Loaded for the move",
    width: 1080,
    height: 810,
  },
];

export function WorkGallery() {
  return (
    <section id="work" className="bg-background py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Our Work</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">Real moves, carefully packed</h2>
          <p className="mt-4 text-muted-foreground">
            Furniture wrapped, labeled and loaded by the Movara Movers team.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {photos.map((photo, i) => (
            <Reveal as="li" key={photo.src} delay={(i % 2) * 90}>
              <figure className="overflow-hidden rounded-3xl border border-border bg-card shadow-lift">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-5 py-4 text-sm font-semibold text-navy">{photo.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
