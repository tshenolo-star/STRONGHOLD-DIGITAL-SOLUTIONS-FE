import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import { images } from "@/data/images";
import { storyParagraphs } from "@/data/about";

export default function OurStory() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <div data-anim="left">
          <SectionHeading title="Our story" />
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-navy-700">
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <Image
          data-anim="right"
          src={images.ourStory.src}
          alt={images.ourStory.alt}
          width={640}
          height={440}
          className="aspect-[16/11] w-full rounded-lg object-cover"
        />
      </div>
    </section>
  );
}
