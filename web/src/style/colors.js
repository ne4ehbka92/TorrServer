import { rgba } from 'polished'

// Streaming-service (Netflix-like) palette.
// Dark is the primary "cinema" experience; light keeps the same accent but on paper.
const NETFLIX_RED = '#e50914'
const NETFLIX_RED_HOVER = '#f6121d'
const CINEMA_BG = '#141414'
const CINEMA_BG_SECONDARY = '#181818'
const CINEMA_SURFACE = '#232323'

export const themeColors = {
  light: {
    app: {
      headerToggleColor: NETFLIX_RED,
      appSecondaryColor: '#f3f3f3',
      sidebarBGColor: '#181818',
      sidebarFillColor: '#e5e5e5',
      paperColor: '#ffffff',
    },
    torrentCard: {
      accentCardColor: NETFLIX_RED_HOVER,
      buttonBGColor: rgba('#656565', 0.4),
      cardPrimaryColor: '#ffffff',
      cardSecondaryColor: '#ececec',
    },
    dialogTorrentDetailsContent: {
      posterBGColor: '#d9d9d9',
      gradientStartColor: '#f5f5f5',
      gradientEndColor: '#e3e3e3',
      chacheSectionBGColor: '#dedede',
      widgetFontColor: '#141414',
      titleFontColor: '#000',
      subNameFontColor: '#7c7b7c',
      torrentFilesSectionBGColor: '#f1eff3',
    },
    detailedView: {
      gradientStartColor: '#f5f5f5',
      gradientEndColor: '#e3e3e3',
      cacheSectionBGColor: '#fff',
    },
    addDialog: {
      gradientStartColor: '#f5f5f5',
      gradientEndColor: '#e3e3e3',
      fontColor: '#000',
      notificationErrorBGColor: '#c82e3f',
      notificationSuccessBGColor: '#3a7d44',
      languageSwitchBGColor: '#dcdcdc',
      languageSwitchFontColor: '#141414',
      posterBGColor: '#d9d9d9',
    },
    torrentFunctions: {
      fontColor: '#000',
    },
    table: {
      defaultPrimaryColor: '#e8e8e8',
      defaultSecondaryColor: '#f2f2f2',
      defaultTertiaryColor: '#fafafa',
    },
    settingsDialog: {
      contentBG: '#f1eff3',
      footerBG: '#fff',
    },
  },
  dark: {
    app: {
      headerToggleColor: rgba('#ffffff', 0.12),
      appSecondaryColor: CINEMA_BG,
      sidebarBGColor: '#000000',
      sidebarFillColor: '#e5e5e5',
      paperColor: CINEMA_SURFACE,
    },
    torrentCard: {
      accentCardColor: NETFLIX_RED,
      buttonBGColor: rgba('#6f6f6f', 0.4),
      cardPrimaryColor: CINEMA_BG_SECONDARY,
      cardSecondaryColor: rgba('#ffffff', 0.08),
    },
    dialogTorrentDetailsContent: {
      posterBGColor: rgba('#ffffff', 0.1),
      gradientStartColor: CINEMA_BG_SECONDARY,
      gradientEndColor: CINEMA_BG,
      chacheSectionBGColor: CINEMA_SURFACE,
      widgetFontColor: rgba('#fff', 0.9),
      titleFontColor: '#f1eff3',
      subNameFontColor: '#b3b3b3',
      torrentFilesSectionBGColor: rgba('#181818', 0.95),
    },
    detailedView: {
      gradientStartColor: CINEMA_BG_SECONDARY,
      gradientEndColor: CINEMA_BG,
      cacheSectionBGColor: CINEMA_SURFACE,
    },
    addDialog: {
      gradientStartColor: CINEMA_BG_SECONDARY,
      gradientEndColor: CINEMA_BG,
      fontColor: '#fff',
      notificationErrorBGColor: '#c82e3f',
      notificationSuccessBGColor: CINEMA_SURFACE,
      languageSwitchBGColor: CINEMA_SURFACE,
      languageSwitchFontColor: '#e5e5e5',
      posterBGColor: '#3a3a3a',
    },
    torrentFunctions: {
      fontColor: '#f1eff3',
    },
    table: {
      defaultPrimaryColor: CINEMA_BG_SECONDARY,
      defaultSecondaryColor: rgba('#232323', 0.95),
      defaultTertiaryColor: CINEMA_SURFACE,
    },
    settingsDialog: {
      contentBG: '#1f1f1f',
      footerBG: '#000000',
    },
  },
}

export const mainColors = {
  light: {
    primary: NETFLIX_RED,
    secondary: NETFLIX_RED,
    labels: rgba('#000', 0.9),
  },
  dark: {
    primary: CINEMA_BG,
    secondary: '#e5e5e5',
    labels: rgba('#fff', 0.9),
  },
}

export const streamingColors = {
  red: NETFLIX_RED,
  redHover: NETFLIX_RED_HOVER,
  cinemaBg: CINEMA_BG,
  cinemaBgSecondary: CINEMA_BG_SECONDARY,
  surface: CINEMA_SURFACE,
}
