import { useLanguage } from "../i18n";
import { CallToAction, Faq, Feature, Hero, Overview, Privacy, Pro, Stats } from "./home/Sections";

export function Home() {
  const { t } = useLanguage();
  const home = t.home;
  return (
    <>
      <Hero />
      <Stats />
      <Overview />
      <Feature id="games" section={home.games} slot="games" tint="bg-peach" mascot="puzzle" />
      <Feature id="stories" section={home.stories} slot="story" flip tint="bg-sky" mascot="read" />
      <Feature id="sleep" section={home.sleep} slot="sleep" tint="bg-lilac" mascot="sleep" />
      <Feature section={home.wonder} slot="wonder" flip tint="bg-mint" />
      <Feature section={home.maker} slot="maker" tint="bg-peach" />
      <Feature section={home.parents} slot="report" flip tint="bg-sky" mascot="safe" />
      <Privacy />
      <Pro />
      <Faq />
      <CallToAction />
    </>
  );
}
