'use client';

import styled from 'styled-components';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { SIGNUP_URL } from '@/lib/links';

const Container = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 12px;
  ${({ $fullWidth }) => $fullWidth && 'width: 100%; max-width: 400px;'}
`;

const Row = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  ${({ $fullWidth }) => $fullWidth && 'width: 100%;'}
`;

const ButtonWrap = styled.div<{ $fullWidth?: boolean }>`
  ${({ $fullWidth }) => $fullWidth && 'flex: 1;'}
`;

const PrimaryButton = styled.a<{ $fullWidth?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  ${({ $fullWidth }) => ($fullWidth ? 'width: 100%;' : 'align-self: flex-start;')}
  padding: 16px 28px;
  border-radius: var(--radius-sm);
  box-sizing: border-box;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.2;
  text-decoration: none;
  background: var(--button-primary-bg);
  color: var(--button-primary-text);
  transition: background 0.2s ease;

  &:hover {
    background: var(--button-primary-hover);
  }
`;

const StoreBadge = styled.div<{ $fullWidth?: boolean }>`
  display: inline-flex;
  ${({ $fullWidth }) => $fullWidth && 'width: 100%; justify-content: center;'}
  align-items: center;
  gap: 10px;
  padding: 11px 18px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  box-sizing: border-box;
  background: var(--bg-subtle);
  color: var(--text);
  opacity: 0.55;
  cursor: not-allowed;
`;

const StoreLabel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const StoreSubline = styled.span`
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.04em;
  line-height: 1;
  opacity: 0.9;
`;

const StoreName = styled.span`
  font-size: 13px;
  font-weight: 700;
  line-height: 1.2;
`;

const STORES = [
  {
    name: 'App Store',
    icon: 'M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z',
  },
  {
    name: 'Google Play',
    icon: 'M3.18 23.76c.3.17.64.2.96.08l12.29-7.1-2.73-2.73zM.91 1.48A1.5 1.5 0 0 0 .5 2.5v19a1.5 1.5 0 0 0 .41 1.02l.05.05L12.2 11.3v-.26L.96 1.43zM22.1 10.3l-2.89-1.67-3.06 3.06 3.06 3.06 2.91-1.68a1.48 1.48 0 0 0 0-2.77zM4.14.24 16.43 7.34 13.7 10.07.14.05A1.5 1.5 0 0 1 4.14.24z',
  },
];

export function StoreButtons({ fullWidth }: { fullWidth?: boolean }) {
  const t = useTranslations('cta');

  return (
    <Container $fullWidth={fullWidth}>
      <PrimaryButton href={SIGNUP_URL} $fullWidth={fullWidth}>
        {t('tryFree')}
        <ArrowRight size={18} aria-hidden="true" />
      </PrimaryButton>

      <Row $fullWidth={fullWidth}>
        {STORES.map(({ name, icon }) => (
          <ButtonWrap key={name} $fullWidth={fullWidth}>
            <StoreBadge $fullWidth={fullWidth} aria-disabled="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={icon} />
              </svg>
              <StoreLabel>
                <StoreSubline>{t('comingSoon')}</StoreSubline>
                <StoreName>{name}</StoreName>
              </StoreLabel>
            </StoreBadge>
          </ButtonWrap>
        ))}
      </Row>
    </Container>
  );
}
