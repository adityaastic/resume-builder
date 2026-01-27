import React from 'react';
import styled from '@emotion/styled';
import { ISpokenLanguage } from '@/stores/spokenLanguages.interface';

const LanguagesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11px;
`;

const LanguageItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const LanguageIcon = styled.span`
  font-size: 14px;
`;

const LanguageName = styled.span`
  font-weight: 500;
`;

const LanguageSeparator = styled.span`
  color: #999;
`;

const Proficiency = styled.span`
  font-style: italic;
  color: #666;
`;

export default function ClassicalLanguages({ languages }: { languages: ISpokenLanguage[] }) {
  return (
    <LanguagesContainer>
      {languages.map((lang, index) => (
        <LanguageItem key={index}>
          <LanguageIcon>🌐</LanguageIcon>
          <LanguageName>{lang.name}</LanguageName>
          <LanguageSeparator>·</LanguageSeparator>
          <Proficiency>{lang.proficiency}</Proficiency>
        </LanguageItem>
      ))}
    </LanguagesContainer>
  );
}
