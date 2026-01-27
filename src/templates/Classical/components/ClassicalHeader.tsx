import React from 'react';
import styled from '@emotion/styled';
import { IBasics } from '@/stores/index.interface';

const HeaderContainer = styled.div`
  text-align: center;
  border-bottom: 3px solid #000;
  padding-bottom: 15px;
`;

const Name = styled.h1`
  font-size: 28px;
  font-weight: bold;
  margin: 0 0 5px 0;
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const Tagline = styled.p`
  font-size: 13px;
  font-style: italic;
  margin: 5px 0;
  color: #333;
`;

const ContactInfo = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
  font-size: 11px;
  margin-top: 10px;
  flex-wrap: wrap;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;

  &:not(:last-child)::after {
    content: '•';
    margin-left: 15px;
  }
`;

export default function ClassicalHeader({ basics }: { basics: IBasics }) {
  return (
    <HeaderContainer>
      <Name>{basics.name}</Name>
      {basics.label && <Tagline>{basics.label}</Tagline>}

      <ContactInfo>
        {basics.phone && (
          <ContactItem>
            <span>📞</span>
            <span>{basics.phone}</span>
          </ContactItem>
        )}
        {basics.email && (
          <ContactItem>
            <span>✉</span>
            <span>{basics.email}</span>
          </ContactItem>
        )}
        {basics.url && (
          <ContactItem>
            <span>🔗</span>
            <span>{basics.url}</span>
          </ContactItem>
        )}
        {basics.location.city && (
          <ContactItem>
            <span>📍</span>
            <span>{basics.location.city}</span>
          </ContactItem>
        )}
      </ContactInfo>
    </HeaderContainer>
  );
}
