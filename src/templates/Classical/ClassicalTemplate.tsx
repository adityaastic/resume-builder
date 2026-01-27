import React, { useContext } from 'react';
import styled from '@emotion/styled';
import { StateContext } from '@/modules/builder/resume/ResumeLayout';
import { SectionValidator } from '@/helpers/common/components/ValidSectionRenderer';

// Import components
import ClassicalHeader from './components/ClassicalHeader';
import ClassicalEducation from './components/ClassicalEducation';
import ClassicalExperience from './components/ClassicalExperience';
import ClassicalSkills from './components/ClassicalSkills';
import ClassicalAwards from './components/ClassicalAwards';
import ClassicalLanguages from './components/ClassicalLanguages';
import ClassicalInterests from './components/ClassicalInterests';

const ResumeContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 40px 50px;
  font-family: 'Times New Roman', serif;
  line-height: 1.5;

  @media print {
    padding: 20px 40px;
  }
`;

const ContentContainer = styled.div`
  display: flex;
  gap: 30px;
  margin-top: 20px;
`;

const LeftColumn = styled.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const RightColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const SectionTitle = styled.h2`
  font-size: 14px;
  font-weight: bold;
  text-transform: uppercase;
  border-bottom: 2px solid #000;
  padding-bottom: 5px;
  margin-bottom: 15px;
`;

export default function ClassicalTemplate() {
  const resumeData = useContext(StateContext);

  return (
    <ResumeContainer>
      {/* Header with name and contact */}
      <ClassicalHeader basics={resumeData.basics} />

      <ContentContainer>
        {/* Left Column */}
        <LeftColumn>
          {/* Education Section */}
          <SectionValidator value={resumeData.education}>
            <div>
              <SectionTitle>EDUCATION</SectionTitle>
              <ClassicalEducation education={resumeData.education} />
            </div>
          </SectionValidator>

          {/* Experience Section */}
          <SectionValidator value={resumeData.work}>
            <div>
              <SectionTitle>EXPERIENCE</SectionTitle>
              <ClassicalExperience work={resumeData.work} />
            </div>
          </SectionValidator>
        </LeftColumn>

        {/* Right Column */}
        <RightColumn>
          {/* Skills Section */}
          <SectionValidator
            value={resumeData.skills.languages.concat(resumeData.skills.frameworks)}
          >
            <div>
              <SectionTitle>SKILLS</SectionTitle>
              <ClassicalSkills
                skills={resumeData.skills.languages.concat(
                  resumeData.skills.frameworks,
                  resumeData.skills.technologies
                )}
              />
            </div>
          </SectionValidator>

          {/* Languages Section */}
          <SectionValidator value={resumeData.spokenLanguages}>
            <div>
              <SectionTitle>LANGUAGES</SectionTitle>
              <ClassicalLanguages languages={resumeData.spokenLanguages} />
            </div>
          </SectionValidator>

          {/* Interests Section */}
          <SectionValidator value={resumeData.interests}>
            <div>
              <SectionTitle>OTHER INTERESTS</SectionTitle>
              <ClassicalInterests interests={resumeData.interests} />
            </div>
          </SectionValidator>

          {/* Awards Section */}
          <SectionValidator value={resumeData.awards}>
            <div>
              <SectionTitle>AWARDS</SectionTitle>
              <ClassicalAwards awards={resumeData.awards} />
            </div>
          </SectionValidator>
        </RightColumn>
      </ContentContainer>
    </ResumeContainer>
  );
}
