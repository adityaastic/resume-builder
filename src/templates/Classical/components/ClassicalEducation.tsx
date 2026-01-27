import React from 'react';
import styled from '@emotion/styled';
import { IEducation } from '@/stores/index.interface';
import { dateParser } from '@/helpers/utils';

const EducationContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const EducationItem = styled.div`
  margin-bottom: 10px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 3px;
`;

const Institution = styled.div`
  font-weight: bold;
  font-size: 13px;
`;

const DateRange = styled.div`
  font-size: 11px;
  font-style: italic;
  color: #555;
`;

const Degree = styled.div`
  font-size: 12px;
  margin-top: 2px;
`;

const Details = styled.ul`
  margin: 5px 0 0 20px;
  padding: 0;
  font-size: 11px;

  li {
    margin-bottom: 3px;
  }
`;

export default function ClassicalEducation({ education }: { education: IEducation[] }) {
  return (
    <EducationContainer>
      {education.map((edu, index) => (
        <EducationItem key={index}>
          <Header>
            <Institution>{edu.institution}</Institution>
            <DateRange>
              {dateParser(edu.startDate)} –{' '}
              {edu.isStudyingHere ? 'present' : dateParser(edu.endDate)}
            </DateRange>
          </Header>
          <Degree>
            {edu.studyType} - {edu.area}
          </Degree>
          {edu.score && (
            <Details>
              <li>GPA/Score: {edu.score}</li>
            </Details>
          )}
          {edu.courses && edu.courses.length > 0 && (
            <Details>
              {edu.courses.map((course, idx) => (
                <li key={idx}>{course}</li>
              ))}
            </Details>
          )}
        </EducationItem>
      ))}
    </EducationContainer>
  );
}
