import DispatchLine from "@/components/DispatchLine";
import LeadDispatch from "@/components/LeadDispatch";
import MorningWire from "@/components/MorningWire";
import AcrossMaine from "@/components/AcrossMaine";
import StatePolicy from "@/components/StatePolicy";
import WorkingMaine from "@/components/WorkingMaine";
import CoastSection from "@/components/CoastSection";
import NorthWoods from "@/components/NorthWoods";
import CommunitiesSection from "@/components/CommunitiesSection";
import MaineTable from "@/components/MaineTable";
import TravelSection from "@/components/TravelSection";
import BeautyWellnessSection from "@/components/BeautyWellnessSection";
import SportsSection from "@/components/SportsSection";
import NightShift from "@/components/NightShift";
import OpinionAnalysis from "@/components/OpinionAnalysis";
import DispatchArchive from "@/components/DispatchArchive";
import Newsletter from "@/components/Newsletter";
import {
  getAllArticles,
  getArticlesByCategory,
  getArticlesByCategories,
  getFeaturedArticles,
  getRecentArticles,
} from "@/lib/articles";
import type { Article } from "@/types/article";

function take<T>(arr: T[], n: number): T[] {
  return arr.slice(0, n);
}

function excluding(arr: Article[], used: Set<string>): Article[] {
  return arr.filter((a) => !used.has(a.slug));
}

export default function HomePage() {
  const all = getAllArticles();
  const used = new Set<string>();

  function claim(article: Article | undefined) {
    if (article) used.add(article.slug);
    return article;
  }
  function claimAll(articles: Article[]) {
    articles.forEach((a) => used.add(a.slug));
    return articles;
  }

  const featured = getFeaturedArticles();
  const leadCandidate = featured[0] ?? all[0];
  const lead = claim(leadCandidate);

  const leadSupporting = claimAll(take(excluding(all, used), 3));

  const morningWire = claimAll(take(excluding(getRecentArticles(), used), 6));

  const maineArticles = excluding(getArticlesByCategory("maine"), used);
  const acrossMaineLead = claim(maineArticles[0] ?? excluding(all, used)[0]);
  const acrossMainePool = excluding(all, used);

  const politicsArticles = excluding(getArticlesByCategory("politics"), used);
  const policyLead = claim(politicsArticles[0]);
  const policySupporting = claimAll(take(excluding(getArticlesByCategory("politics"), used), 3));

  const businessArticles = excluding(getArticlesByCategories(["business", "technology"]), used);
  const workingFeatured = claim(businessArticles[0]);
  const workingBrief = claim(excluding(getArticlesByCategories(["business", "technology"]), used)[0]);
  const workingProfile = claim(excluding(getArticlesByCategories(["business", "technology"]), used)[0]);
  const workingSupporting = claimAll(
    take(excluding(getArticlesByCategories(["business", "technology"]), used), 3)
  );

  const coastArticles = excluding(getArticlesByCategories(["coast", "environment"]), used);
  const coastLead = claim(coastArticles[0]);
  const coastSupporting = claimAll(
    take(excluding(getArticlesByCategories(["coast", "environment"]), used), 3)
  );

  const northWoodsPool = excluding(getArticlesByCategory("environment"), used);
  const northWoodsLead = claim(northWoodsPool[0] ?? excluding(getArticlesByCategory("coast"), used)[0]);
  const northWoodsReports = claimAll(
    take(excluding(getArticlesByCategories(["environment", "coast"]), used), 3)
  );

  const communitiesArticles = excluding(getArticlesByCategory("communities"), used);
  const communitiesFeatured = claim(communitiesArticles[0]);
  const communitiesSupporting = claimAll(
    take(excluding(getArticlesByCategory("communities"), used), 4)
  );

  const foodArticles = excluding(getArticlesByCategories(["food-culture", "culture"]), used);
  const tableLead = claim(foodArticles[0]);
  const tableProducer = claim(excluding(getArticlesByCategories(["food-culture", "culture"]), used)[0]);
  const tableDining = claim(excluding(getArticlesByCategories(["food-culture", "culture"]), used)[0]);
  const tableCulture = claimAll(
    take(excluding(getArticlesByCategories(["food-culture", "culture"]), used), 3)
  );

  const travelArticles = excluding(getArticlesByCategory("travel"), used);
  const travelWide = claim(travelArticles[0]);
  const travelReports = claimAll(take(excluding(getArticlesByCategory("travel"), used), 3));
  const travelRoadNotes = claimAll(take(excluding(getArticlesByCategory("travel"), used), 4));

  const beautyArticles = excluding(getArticlesByCategory("beauty-wellness"), used);
  const beautyLead = claim(beautyArticles[0]);
  const beautySupporting = claimAll(
    take(excluding(getArticlesByCategory("beauty-wellness"), used), 4)
  );

  const sportsArticles = excluding(getArticlesByCategory("sports"), used);
  const sportsLead = claim(sportsArticles[0]);
  const sportsSupporting = claimAll(take(excluding(getArticlesByCategory("sports"), used), 3));

  const cultureArticles = excluding(getArticlesByCategory("culture"), used);
  const nightPortrait = claim(cultureArticles[0] ?? excluding(all, used)[0]);
  const nightHorizontal = claimAll(take(excluding(getArticlesByCategory("culture"), used), 2));
  const nightEvents = claimAll(take(excluding(getArticlesByCategory("culture"), used), 4));

  const opinionArticles = excluding(getArticlesByCategory("opinion"), used);
  const opinionLead = claim(opinionArticles[0]);
  const opinionSupporting = claimAll(take(excluding(getArticlesByCategory("opinion"), used), 3));

  return (
    <>
      <DispatchLine />

      {lead && <LeadDispatch lead={lead} supporting={leadSupporting} />}

      {morningWire.length > 0 && <MorningWire articles={morningWire} />}

      {acrossMaineLead && <AcrossMaine lead={acrossMaineLead} articles={acrossMainePool} />}

      {policyLead && <StatePolicy lead={policyLead} supporting={policySupporting} />}

      {workingFeatured && (
        <WorkingMaine
          featured={workingFeatured}
          brief={workingBrief}
          supporting={workingSupporting}
          profile={workingProfile}
        />
      )}

      {coastLead && <CoastSection panoramic={coastLead} supporting={coastSupporting} />}

      {northWoodsLead && <NorthWoods lead={northWoodsLead} fieldReports={northWoodsReports} />}

      {communitiesFeatured && (
        <CommunitiesSection featured={communitiesFeatured} supporting={communitiesSupporting} />
      )}

      {tableLead && (
        <MaineTable
          lead={tableLead}
          producerProfile={tableProducer}
          diningReport={tableDining}
          cultureStories={tableCulture}
        />
      )}

      {travelWide && (
        <TravelSection wide={travelWide} reports={travelReports} roadNotes={travelRoadNotes} />
      )}

      {beautyLead && <BeautyWellnessSection lead={beautyLead} supporting={beautySupporting} />}

      {sportsLead && <SportsSection lead={sportsLead} supporting={sportsSupporting} />}

      {nightPortrait && (
        <NightShift
          portraitFeature={nightPortrait}
          horizontalReports={nightHorizontal}
          events={nightEvents}
        />
      )}

      {opinionLead && <OpinionAnalysis lead={opinionLead} supporting={opinionSupporting} />}

      <DispatchArchive />
      <Newsletter />
    </>
  );
}
