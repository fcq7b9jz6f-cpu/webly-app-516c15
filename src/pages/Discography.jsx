
import React from 'react';
import PageHeader from '../components/PageHeader';
import SongGrid from '../components/SongGrid';

export default function Discography() {
  return (
    <div className="bg-black">
      <PageHeader 
        title="أغانٍ" 
        gradientText="خالدة"
        subtitle="مجموعة من أشهر ما غنت كوكب الشرق، أعمال فنية نقشت في ذاكرة التاريخ الموسيقي العربي."
      />
      <SongGrid />
    </div>
  );
}
