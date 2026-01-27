import React from 'react';
import styled from '@emotion/styled';
import { IAwardItem } from '@/stores/awards.interface';
import { dateParser } from '@/helpers/utils';

const AwardsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 11px;
`;

const AwardItem = styled.div`
  margin-bottom: 8px;
`;

const AwardYear = styled.div`
  font-weight: bold;
  font-size: 12px;
  margin-bottom: 2px;
`;

const AwardTitle = styled.div`
  font-weight: 600;
  margin-bottom: 2px;
`;

const AwardContest = styled.div`
  font-style: italic;
  color: #555;
`;

const AwardSummary = styled.div`
  margin-top: 3px;
  font-size: 10px;
`;

export default function ClassicalAwards({ awards }: { awards: IAwardItem[] }) {
  return (
    <AwardsContainer>
      {awards.map((award, index) => (
        <AwardItem key={index}>
          <AwardYear>{dateParser(award.date, 'YYYY')}</AwardYear>
          <AwardTitle>{award.title}</AwardTitle>
          <AwardContest>{award.awarder}</AwardContest>
          {award.summary && <AwardSummary>{award.summary}</AwardSummary>}
        </AwardItem>
      ))}
    </AwardsContainer>
  );
}
