import React from 'react';
import styled from '@emotion/styled';
import { IExperienceItem } from '@/stores/experience.interface';
import { HTMLRenderer } from '@/helpers/common/components/HTMLRenderer';
import { dateParser } from '@/helpers/utils';

const ExperienceContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ExperienceItem = styled.div`
  margin-bottom: 15px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 3px;
`;

const Company = styled.div`
  font-weight: bold;
  font-size: 13px;
`;

const DateRange = styled.div`
  font-size: 11px;
  font-style: italic;
  color: #555;
`;

const Position = styled.div`
  font-size: 12px;
  font-style: italic;
  margin-top: 2px;
  margin-bottom: 5px;
`;

const Summary = styled.div`
  font-size: 11px;
  margin-left: 0;

  ul {
    margin: 5px 0 0 20px;
    padding: 0;
  }

  li {
    margin-bottom: 3px;
  }
`;

export default function ClassicalExperience({ work }: { work: IExperienceItem[] }) {
  return (
    <ExperienceContainer>
      {work.map((job, index) => (
        <ExperienceItem key={index}>
          <Header>
            <Company>{job.name}</Company>
            <DateRange>
              {dateParser(job.startDate)} –{' '}
              {job.isWorkingHere ? 'present' : dateParser(job.endDate)}
            </DateRange>
          </Header>
          <Position>{job.position}</Position>
          {job.years && (
            <DateRange style={{ marginBottom: '5px' }}>Duration: {job.years}</DateRange>
          )}
          <Summary>
            <HTMLRenderer htmlString={job.summary} />
          </Summary>
        </ExperienceItem>
      ))}
    </ExperienceContainer>
  );
}
