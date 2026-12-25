import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { featuredVideo } from "@/lib/media";
import type { Locale } from "@/lib/site-config";

interface VideoDict {
  label: string;
  title: string;
  playButton: string;
}

interface VideoFeatureProps {
  lang: Locale;
  dict: VideoDict;
}

export function VideoFeature({ lang, dict }: VideoFeatureProps) {
  return (
    <section id="video" className="bg-charcoal py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading label={dict.label} title={dict.title} dark />
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 overflow-hidden">
            <VideoPlayer
              src={featuredVideo.src}
              poster={featuredVideo.poster}
              alt={featuredVideo.alt[lang]}
              type={featuredVideo.type}
              playLabel={dict.playButton}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
