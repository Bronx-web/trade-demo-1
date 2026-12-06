import React from 'react';
import { MASONRY_ASSETS, getAssetUrl } from '../constants/images';
import PageHero from '../components/PageHero';
import JoinCrew from '../components/JoinCrew';

const Careers: React.FC = () => (
  <div className="bg-white">
    <PageHero
      image={getAssetUrl(MASONRY_ASSETS.premium.crew)}
      title={<>Join Our <span className="text-[#F88913]">Crew</span></>}
      subtitle="Good brickies are hard to find. If you take pride in straight lines and clean sites, we want to hear from you."
    />
    <JoinCrew />
  </div>
);

export default Careers;
