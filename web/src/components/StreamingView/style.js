import styled, { css } from 'styled-components'
import Typography from '@material-ui/core/Typography'
import { rgba } from 'polished'

export const BannerWrapper = styled.div`
  ${({ theme }) => css`
    position: relative;
    min-height: 420px;
    margin: -20px -20px 10px;
    padding: 60px 4% 40px;
    display: flex;
    align-items: flex-end;
    overflow: hidden;
    background: ${theme.app.appSecondaryColor};

    @media (max-width: 700px) {
      min-height: 320px;
      margin: -10px -10px 5px;
      padding: 40px 16px 24px;
    }
  `}
`

export const BannerBackdrop = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  filter: brightness(0.45) saturate(1.1);
  z-index: 0;
  pointer-events: none;

  /* Hide portrait posters stretched as backdrop on wide screens is acceptable — Netflix does the same blur */
`

export const BannerContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 640px;
  color: #fff;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8);
`

export const BannerTitle = styled(Typography)`
  && {
    font-weight: 800;
    letter-spacing: -0.5px;
    text-transform: uppercase;
    margin-bottom: 8px;

    @media (max-width: 700px) {
      font-size: 1.6rem !important;
    }
  }
`

export const BannerMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  opacity: 0.9;
  margin-bottom: 12px;
`

export const BannerDescription = styled.div`
  font-size: 0.9rem;
  line-height: 1.5;
  opacity: 0.85;
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-all;
`

const sharedButton = css`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  padding: 10px 26px;
  font-size: 1rem;
  font-weight: 600;
  transition: background 0.2s, transform 0.15s;

  svg {
    width: 24px;
    height: 24px;
  }

  :active {
    transform: scale(0.97);
  }
`

export const BannerButton = styled.button`
  ${sharedButton}
  background: #e50914;
  color: #fff;

  :hover {
    background: #f6121d;
  }
`

export const GhostButton = styled.button`
  ${sharedButton}
  background: ${rgba('#8c8c8c', 0.4)};
  color: #fff;

  :hover {
    background: ${rgba('#8c8c8c', 0.6)};
  }
`

export const BannerActions = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`

export const RowSection = styled.section`
  padding: 12px 4%;

  @media (max-width: 700px) {
    padding: 8px 16px;
  }
`

export const RowTitle = styled.h3`
  ${({ theme }) => css`
    color: ${theme.labels};
    font-size: 1.15rem;
    font-weight: 700;
    margin: 0 0 10px;
    display: flex;
    align-items: baseline;
    gap: 8px;

    .count {
      font-size: 0.75rem;
      font-weight: 400;
      opacity: 0.5;
    }
  `}
`

export const RowScroller = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(160px, 200px);
  gap: 14px;
  overflow-x: auto;
  padding-bottom: 10px;
  scroll-snap-type: x proximity;
  scrollbar-width: thin;

  ::-webkit-scrollbar {
    height: 6px;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }

  @media (max-width: 700px) {
    grid-auto-columns: minmax(120px, 140px);
    gap: 10px;
  }
`

export const PosterTile = styled.div`
  scroll-snap-align: start;
  cursor: pointer;
  outline: none;

  :focus-visible > div {
    box-shadow: 0 0 0 3px #e50914;
  }
`

export const PosterImageWrapper = styled.div`
  ${({ theme }) => css`
    position: relative;
    aspect-ratio: 2 / 3;
    border-radius: 6px;
    overflow: hidden;
    background: ${theme.torrentCard.cardPrimaryColor};
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    svg {
      position: absolute;
      inset: 25%;
      width: 50%;
      height: 50%;
      fill: ${rgba('#ffffff', 0.25)};
    }
  `}
`

export const PosterOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px;
  opacity: 0;
  transition: opacity 0.2s ease;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, transparent 35%, rgba(0, 0, 0, 0.75) 100%);

  .overlay-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .overlay-category {
    font-size: 0.6rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #fff;
    background: rgba(0, 0, 0, 0.5);
    padding: 2px 6px;
    border-radius: 3px;
  }

  .overlay-actions {
    display: flex;
    gap: 8px;
    justify-content: center;
    margin-bottom: 24px;
  }

  .round-btn {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.6);
    background: rgba(42, 42, 42, 0.7);
    color: #fff;
    cursor: pointer;
    transition: 0.15s;

    svg {
      position: static;
      width: 22px;
      height: 22px;
      inset: auto;
      fill: currentColor;
    }

    :hover {
      background: #fff;
      color: #000;
      border-color: #fff;
    }

    &.primary {
      background: #e50914;
      border-color: #e50914;

      :hover {
        background: #f6121d;
        color: #fff;
      }
    }
  }

  @media (hover: hover) {
    ${PosterTile}:hover &,
    ${PosterTile}:focus-visible & {
      opacity: 1;
    }

    ${PosterTile}:hover {
      ${PosterImageWrapper} {
        transform: scale(1.04);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
      }
    }
  }

  @media (hover: none) {
    opacity: 1;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, transparent 30%, rgba(0, 0, 0, 0.55) 100%);
  }
`

export const ProgressBadge = styled.div`
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 8px;
  height: 16px;
  border-radius: 3px;
  background: rgba(0, 0, 0, 0.6);
  overflow: hidden;
  display: flex;
  align-items: center;

  .bar {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    background: #e50914;
    transition: width 0.5s;
  }

  span {
    position: relative;
    margin-left: auto;
    margin-right: 4px;
    font-size: 10px;
    color: #fff;
    font-weight: 600;
  }
`

export const PosterTitle = styled.div`
  ${({ theme }) => css`
    margin-top: 8px;
    font-size: 0.82rem;
    color: ${theme.labels};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  `}
`

export const EmptyState = styled.div`
  ${({ theme }) => css`
    display: grid;
    place-items: center;
    gap: 12px;
    padding: 80px 20px;
    text-align: center;
    color: ${theme.labels};

    svg {
      width: 120px;
      height: 120px;
      fill: ${rgba('#ffffff', 0.2)};
    }

    h2 {
      margin: 0;
      font-weight: 700;
    }

    p {
      margin: 0 0 12px;
      opacity: 0.6;
    }
  `}
`

export const ShowcaseWrapper = styled.div`
  grid-area: content;
  padding: 20px;
  overflow: auto;
  display: flex;
  flex-direction: column;
  /* Netflix-like cinematic backdrop behind the showcase */
  background: radial-gradient(120% 80% at 50% 0%, rgba(30, 30, 40, 0.55) 0%, transparent 60%);

  @media (max-width: 700px) {
    padding: 10px;
  }
`

export const LoadingWrapper = styled.div`
  grid-area: content;
  display: grid;
  place-items: center;
  height: 60vh;
  overflow: auto;
`

export const SearchFieldWrapper = styled.div`
  position: relative;
  margin-top: 3px;

  > .MuiSvgIcon-root {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 1;
    pointer-events: none;
  }

  .MuiOutlinedInput-input {
    padding-left: 46px;
  }

  .MuiInputLabel-outlined:not(.MuiInputLabel-shrink) {
    transform: translate(46px, 12px) scale(1);
  }
`
