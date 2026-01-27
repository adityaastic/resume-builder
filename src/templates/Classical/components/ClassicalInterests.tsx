import React from 'react';
import styled from '@emotion/styled';
import { IInterestGroup } from '@/stores/interests.interface';

const InterestsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 11px;
`;

const InterestGroup = styled.div`
  margin-bottom: 8px;
`;

const Domain = styled.div`
  font-weight: bold;
  text-transform: uppercase;
  font-size: 10px;
  margin-bottom: 4px;
  color: #333;
`;

const InterestList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

const InterestItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const InterestIcon = styled.span`
  font-size: 12px;
`;

export default function ClassicalInterests({ interests }: { interests: IInterestGroup[] }) {
  return (
    <InterestsContainer>
      {interests.map((interest, index) => (
        <InterestGroup key={index}>
          <Domain>{interest.domain}</Domain>
          <InterestList>
            {interest.items.map((item, idx) => (
              <InterestItem key={idx}>
                <InterestIcon>•</InterestIcon>
                <span>{item.name}</span>
              </InterestItem>
            ))}
          </InterestList>
        </InterestGroup>
      ))}
    </InterestsContainer>
  );
}
