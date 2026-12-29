
import { site } from '@/lib/site'
import styles from '@/styles/Sections.module.scss'

/** About: a few short paragraphs in the owner's own words. The words are decision 27. */
export default function AboutSection() {
  return (
    <div className={styles.prose}>
      <p>
        I&apos;m a software engineer. I still spend more time with my code than with actual people, but hey,
        code never talks back. I have a Master of Applied Computer Science from Dalhousie University.
      </p>
      <p>
        Right now I freelance, building websites and backends for clients, and I run{' '}
        <a href={site.qrakr} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
          qrakr.com
        </a>
        , a small startup I founded. On the side I&apos;m teaching myself machine learning, and like
        everything else, I learn it by building something I actually use.
      </p>
      <p>
        Problem solving is my favourite part of the job. I like taking a messy production issue or a new
        feature, breaking it into pieces, and putting it back together in a way that is simple and fast. There
        is nothing like the rush of fixing a bug that has been haunting me for hours. It&apos;s like slaying a
        dragon, but nerdier.
      </p>
      <p>
        When I&apos;m not coding, I&apos;m travelling to new places and trying different cultures. I&apos;m
        also a massive foodie, so if there&apos;s good food around, you can bet I&apos;m first in line. Every
        journey needs a good snack, a questionable playlist and great company.
      </p>
    </div>
  );
}
