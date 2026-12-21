import { useState } from 'react';
import { Navbar, type ProjectTrack } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { UniversitiesSection } from './components/UniversitiesSection';
import { ClubAndCampaignsSection } from './components/ClubAndCampaignsSection';
import { SummitAndEventsSection } from './components/SummitAndEventsSection';
import { RoadmapBudgetSection } from './components/RoadmapBudgetSection';
import { OutreachAndJoinSection } from './components/OutreachAndJoinSection';

import { SchoolsHeroSection } from './components/schools/SchoolsHeroSection';
import { SchoolsIdentityAndModelSection } from './components/schools/SchoolsIdentityAndModelSection';
import { SchoolsCompanionsSection } from './components/schools/SchoolsCompanionsSection';
import { SchoolsMediaAndVideoSection } from './components/schools/SchoolsMediaAndVideoSection';
import { SchoolsRoadmapAndBudgetSection } from './components/schools/SchoolsRoadmapAndBudgetSection';
import { SchoolsOutreachAndJoinSection } from './components/schools/SchoolsOutreachAndJoinSection';

export default function App() {
  const [track, setTrack] = useState<ProjectTrack>('schools');

  const handleSwitchTrack = (nextTrack: ProjectTrack) => {
    setTrack(nextTrack);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F9F7] text-[#11222C]" dir="rtl">
      <Navbar track={track} />
      <main>
        {track === 'schools' ? (
          <>
            <SchoolsHeroSection onSwitchTrack={handleSwitchTrack} />
            <SchoolsIdentityAndModelSection />
            <SchoolsCompanionsSection />
            <SchoolsMediaAndVideoSection />
            <SchoolsRoadmapAndBudgetSection />
            <SchoolsOutreachAndJoinSection onSwitchTrack={handleSwitchTrack} />
          </>
        ) : (
          <>
            <HeroSection onSwitchTrack={handleSwitchTrack} />
            <IdentitySection />
            <UniversitiesSection />
            <ClubAndCampaignsSection />
            <SummitAndEventsSection />
            <RoadmapBudgetSection />
            <OutreachAndJoinSection />
          </>
        )}
      </main>
    </div>
  );
}
