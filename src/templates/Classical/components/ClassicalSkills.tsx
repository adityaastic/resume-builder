import React from 'react';
import styled from '@emotion/styled';
import { ISkillItem } from '@/stores/skill.interface';

const SkillsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 11px;
`;

const SkillItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const SkillIcon = styled.span`
  font-size: 14px;
`;

const SkillName = styled.span`
  font-weight: 500;
`;

export default function ClassicalSkills({ skills }: { skills: ISkillItem[] }) {
  return (
    <SkillsContainer>
      {skills.map((skill, index) => (
        <SkillItem key={index}>
          <SkillIcon>▸</SkillIcon>
          <SkillName>{skill.name}</SkillName>
        </SkillItem>
      ))}
    </SkillsContainer>
  );
}
