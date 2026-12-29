import { site } from "@/lib/site";
import styles from "@/styles/Sections.module.scss";

/** About: a few short paragraphs in the owner's own words. The words are decision 27. */
export default function AboutSection() {
  return (
    <div className={styles.prose}>
      <p>
        I&apos;m a software developer in Halifax, Nova Scotia. I build the
        backend of things. I still spend more time with my code than with actual
        people, but hey, code never talks back.
      </p>
      <p>
        Over the last three years I&apos;ve worked on payment and reporting
        systems that handle thousands of transactions a day.{" "}
        <span className={styles.highlight}>Python and TypeScript</span> are my
        comfort zone. I also hold an MSc in Applied Computer Science from
        Dalhousie University.
      </p>
      <p>
        On the side I&apos;m teaching myself{" "}
        <span className={styles.highlight}>machine learning</span> the way I
        learn everything is by building something I actually use.
      </p>
      <p>
        <span className={styles.highlight}>Problem-solving</span> is where I
        truly shine. I enjoy taking a messy production issue or a new feature,
        breaking it into pieces, and putting it back together in a way that is
        simple and fast. There is nothing like the rush of fixing a bug that has
        been haunting me for hours. It&apos;s like slaying a dragon, but
        nerdier.
      </p>
      <p>
        When I&apos;m not coding, you&apos;ll find me exploring the world like
        travelling to new places, experiencing different cultures, and finding
        inspiration beyond the screen. I&apos;m also a massive foodie so if
        there&apos;s good food around, you can bet I&apos;m first in line. I
        firmly believe that every journey needs a good snack, a questionable
        playlist and great company.
      </p>
    </div>
  );
}
