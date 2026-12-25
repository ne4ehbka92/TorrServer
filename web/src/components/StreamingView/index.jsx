import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import ptt from 'parse-torrent-title'
import CircularProgress from '@material-ui/core/CircularProgress'
import TextField from '@material-ui/core/TextField'
import PlayArrowIcon from '@material-ui/icons/PlayArrow'
import AddIcon from '@material-ui/icons/Add'
import SearchIcon from '@material-ui/icons/Search'
import InfoOutlinedIcon from '@material-ui/icons/InfoOutlined'
import CloseIcon from '@material-ui/icons/Close'
import { getTorrServerHost, viewedHost } from 'utils/Hosts'
import { humanizeSize, removeRedundantCharacters } from 'utils/Utils'
import { NoImageIcon } from 'icons'
import VideoPlayer from 'components/VideoPlayer'
import DialogTorrentDetailsContent from 'components/DialogTorrentDetailsContent'
import AddDialog from 'components/Add/AddDialog'
import NoServerConnection from 'components/TorrentList/NoServerConnection'
import { StyledDialog } from 'style/CustomMaterialUiStyles'
import { GETTING_INFO, IN_DB, CLOSED, PRELOAD, WORKING } from 'torrentStates'
import { TORRENT_CATEGORIES } from 'components/categories'
import { StatusIndicator } from 'components/TorrentCard'
import { isFilePlayable } from 'components/DialogTorrentDetailsContent/helpers'
import { gstreamerMasterUrl, shouldUseGStreamerPlayer, useGStreamerRuntime } from 'utils/GStreamer'

import {
  BannerWrapper,
  BannerBackdrop,
  BannerContent,
  BannerTitle,
  BannerMeta,
  BannerDescription,
  BannerActions,
  BannerButton,
  GhostButton,
  RowSection,
  RowTitle,
  RowScroller,
  PosterTile,
  PosterImageWrapper,
  PosterOverlay,
  PosterTitle,
  ProgressBadge,
  EmptyState,
  ShowcaseWrapper,
  SearchFieldWrapper,
  LoadingWrapper,
} from './style'

const fileName = path => (path || '').split('\\').pop().split('/').pop()

const playableFromTorrent = torrent => (torrent?.file_stats || []).filter(({ path }) => isFilePlayable(path))

const getDisplayTitle = torrent => {
  const parse = key => ptt.parse(torrent.title || '')?.[key] || ptt.parse(torrent.name || '')?.[key]
  const parts = []
  const parsedTitle = removeRedundantCharacters(parse('title'))
  const year = parse('year')
  if (parsedTitle) parts.push(parsedTitle)
  if (year) parts.push(`(${year})`)
  return parts.join(' ') || torrent.title || torrent.name || torrent.hash.slice(0, 8)
}

const downloadProgress = torrent => {
  const size = torrent.torrent_size || 0
  const loaded = torrent.loaded_size || 0
  if (!size) return 0
  return Math.min(100, Math.round((loaded / size) * 100))
}

// "Continue watching": torrents that are still loading/streaming
const isContinueWatching = torrent =>
  [GETTING_INFO, PRELOAD, WORKING].includes(torrent.stat) && downloadProgress(torrent) < 100

const isReadyToPlay = torrent => [WORKING, IN_DB, CLOSED].includes(torrent.stat)

const categoryLabel = (t, category) => {
  const cat = TORRENT_CATEGORIES.find(e => e.key === category)
  return cat ? t(cat.name) : null
}

const TorrentModal = ({ torrent, onClose }) => {
  const { t } = useTranslation()
  const files = playableFromTorrent(torrent)

  return (
    <StyledDialog open onClose={onClose} fullWidth maxWidth='xl' scroll='body'>
      <div style={{ position: 'relative' }}>
        <CloseIcon
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 12,
            right: 16,
            zIndex: 2,
            cursor: 'pointer',
            color: '#fff',
            background: 'rgba(20,20,20,0.7)',
            borderRadius: '50%',
            padding: 4,
          }}
        />
        <DialogTorrentDetailsContent closeDialog={onClose} torrent={torrent} />
      </div>
      {files.length > 0 && (
        <div style={{ padding: '0 24px 16px', fontSize: 12, opacity: 0.7 }}>
          {files.length} {t('Videos')} · {humanizeSize(torrent.torrent_size)}
        </div>
      )}
    </StyledDialog>
  )
}

const PosterCard = ({ torrent, onView, onQuickPlay }) => {
  const { t } = useTranslation()
  const title = getDisplayTitle(torrent)
  const progress = downloadProgress(torrent)
  const playableCount = playableFromTorrent(torrent).length

  return (
    <PosterTile
      role='button'
      tabIndex={0}
      data-poster={torrent.hash}
      onClick={() => onView(torrent)}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onView(torrent)
        }
      }}
    >
      <PosterImageWrapper>
        {torrent.poster ? <img src={torrent.poster} alt={title} loading='lazy' decoding='async' /> : <NoImageIcon />}
        <PosterOverlay>
          <div className='overlay-top'>
            <StatusIndicator stat={torrent.stat} />
            {categoryLabel(t, torrent.category) && (
              <span className='overlay-category'>{categoryLabel(t, torrent.category)}</span>
            )}
          </div>
          <div className='overlay-actions'>
            {playableCount > 0 && (
              <button
                type='button'
                className='round-btn primary'
                title={t('Play')}
                onClick={event => {
                  event.stopPropagation()
                  onQuickPlay(torrent)
                }}
              >
                <PlayArrowIcon />
              </button>
            )}
            <button
              type='button'
              className='round-btn'
              title={t('Details')}
              onClick={event => {
                event.stopPropagation()
                onView(torrent)
              }}
            >
              <InfoOutlinedIcon />
            </button>
          </div>
          {progress > 0 && progress < 100 && (
            <ProgressBadge>
              <div className='bar' style={{ width: `${progress}%` }} />
              <span>{progress}%</span>
            </ProgressBadge>
          )}
        </PosterOverlay>
      </PosterImageWrapper>
      <PosterTitle>{title}</PosterTitle>
    </PosterTile>
  )
}

const TorrentRow = ({ title, torrents, onView, onQuickPlay }) => {
  if (!torrents.length) return null

  return (
    <RowSection>
      <RowTitle>
        {title}
        <span className='count'>{torrents.length}</span>
      </RowTitle>
      <RowScroller>
        {torrents.map(torrent => (
          <PosterCard key={torrent.hash} torrent={torrent} onView={onView} onQuickPlay={onQuickPlay} />
        ))}
      </RowScroller>
    </RowSection>
  )
}

export default function StreamingView({ torrents, isLoading, isOffline, sortCategory }) {
  const { t } = useTranslation()
  const gstRuntime = useGStreamerRuntime()
  const [viewedHashes, setViewedHashes] = useState({})
  const [activeTorrent, setActiveTorrent] = useState(null)
  const [playing, setPlaying] = useState(null)
  const [search, setSearch] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const scrollerRef = useRef(null)

  useEffect(() => {
    document.body.classList.add('streaming-mode')
    return () => document.body.classList.remove('streaming-mode')
  }, [])

  const filtered = useMemo(() => {
    if (!torrents) return []
    const byCategory = torrents.filter(torrent => sortCategory === 'all' || torrent.category === sortCategory)
    const query = search.trim().toLowerCase()
    if (!query) return byCategory
    return byCategory.filter(torrent =>
      [torrent.title, torrent.name].some(name => (name || '').toLowerCase().includes(query)),
    )
  }, [torrents, sortCategory, search])

  // Arrow-key navigation between poster cards (Netflix-style remote navigation)
  useEffect(() => {
    const root = scrollerRef.current
    if (!root) return undefined
    const handleKeyDown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
      const active = document.activeElement
      if (!active || !active.dataset || !active.dataset.poster) return
      const tiles = Array.from(root.querySelectorAll('[data-poster]'))
      const index = tiles.indexOf(active)
      if (index === -1) return
      const next = tiles[index + (event.key === 'ArrowRight' ? 1 : -1)]
      if (next) {
        event.preventDefault()
        next.focus()
        next.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
      }
    }
    root.addEventListener('keydown', handleKeyDown)
    return () => root.removeEventListener('keydown', handleKeyDown)
  }, [filtered.length])

  // Load "viewed" history so quick-play can resume at the last unwatched episode
  useEffect(() => {
    const candidates = filtered.slice(0, 20)
    if (!candidates.length) return undefined
    let active = true
    Promise.all(
      candidates.map(torrent =>
        axios
          .post(viewedHost(), { action: 'list', hash: torrent.hash })
          .then(({ data }) => [torrent.hash, Array.isArray(data) ? data : []])
          .catch(() => [torrent.hash, null]),
      ),
    ).then(pairs => {
      if (!active) return
      setViewedHashes(Object.fromEntries(pairs.filter(([, v]) => v !== null)))
    })
    return () => {
      active = false
    }
  }, [filtered])

  const quickPlay = torrent => {
    const files = playableFromTorrent(torrent)
    if (!files.length) {
      setActiveTorrent(torrent)
      return
    }
    // Prefer the first not-yet-viewed playable file, otherwise the first one
    const watched = new Set((viewedHashes[torrent.hash] || []).map(item => item.file_index))
    const sortedFiles = [...files].sort((a, b) => a.id - b.id)
    const target = sortedFiles.find(file => !watched.has(file.id)) || sortedFiles[0]
    const hls = shouldUseGStreamerPlayer(target.path, gstRuntime)
    const streamUrl = `${getTorrServerHost()}/stream/${encodeURIComponent(fileName(target.path))}?link=${
      torrent.hash
    }&index=${target.id}&play`
    setPlaying({
      torrent,
      file: target,
      hls,
      videoSrc: hls ? gstreamerMasterUrl(torrent.hash, target.id) : streamUrl,
      downloadSrc: streamUrl,
    })
  }

  const rows = useMemo(() => {
    const byNewest = [...filtered].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
    const continueWatching = byNewest.filter(isContinueWatching)
    const rest = byNewest.filter(torrent => !continueWatching.includes(torrent))
    const ready = rest.filter(isReadyToPlay)
    const other = rest.filter(torrent => !ready.includes(torrent))

    const byCategory = key => ready.filter(torrent => torrent.category === key)
    const uncategorized = ready.filter(
      torrent => !TORRENT_CATEGORIES.some(category => category.key === torrent.category),
    )

    return [
      { key: 'continue', title: t('ContinueWatching'), torrents: continueWatching },
      { key: 'movie', title: t('Movies'), torrents: byCategory('movie') },
      { key: 'tv', title: t('Series'), torrents: byCategory('tv') },
      { key: 'music', title: t('Music'), torrents: byCategory('music') },
      { key: 'other', title: t('Other'), torrents: [...byCategory('other'), ...uncategorized, ...other] },
    ]
  }, [filtered, t])

  const featured = useMemo(() => {
    const withPoster = filtered.filter(torrent => torrent.poster)
    const pool = withPoster.length ? withPoster : filtered
    if (!pool.length) return null
    return [...pool].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))[0]
  }, [filtered])

  if (isOffline) {
    return (
      <LoadingWrapper>
        <NoServerConnection />
      </LoadingWrapper>
    )
  }

  if (isLoading && !torrents) {
    return (
      <LoadingWrapper>
        <CircularProgress color='secondary' />
      </LoadingWrapper>
    )
  }

  if (!filtered.length) {
    const hasAnyTorrents = !!torrents?.length
    return (
      <ShowcaseWrapper>
        <SearchFieldWrapper style={{ margin: '0 4% 12px', maxWidth: 480 }}>
          <SearchIcon color='action' />
          <TextField
            id='streaming-search'
            type='search'
            label={t('Search')}
            value={search}
            onChange={event => setSearch(event.target.value)}
            variant='outlined'
            size='small'
            fullWidth
          />
        </SearchFieldWrapper>
        <EmptyState>
          <NoImageIcon />
          <h2>{hasAnyTorrents ? t('Nothing here yet') : t('NoTorrentsAdded')}</h2>
          <p>{t('Add your first torrent to start watching')}</p>
          <BannerButton onClick={() => setIsAddDialogOpen(true)}>
            <AddIcon />
            {t('Add')}
          </BannerButton>
        </EmptyState>

        {isAddDialogOpen && <AddDialog handleClose={() => setIsAddDialogOpen(false)} />}
      </ShowcaseWrapper>
    )
  }

  return (
    <ShowcaseWrapper ref={scrollerRef}>
      <SearchFieldWrapper style={{ margin: '0 4% 12px', maxWidth: 480 }}>
        <SearchIcon color='action' />
        <TextField
          id='streaming-search'
          type='search'
          label={t('Search')}
          value={search}
          onChange={event => setSearch(event.target.value)}
          variant='outlined'
          size='small'
          fullWidth
        />
      </SearchFieldWrapper>

      {featured && (
        <BannerWrapper>
          {featured.poster && <BannerBackdrop src={featured.poster} alt='' aria-hidden='true' />}
          <BannerContent>
            <BannerTitle variant='h3'>{getDisplayTitle(featured)}</BannerTitle>
            <BannerMeta>
              <StatusIndicator stat={featured.stat} />
              <span>{categoryLabel(t, featured.category) || t('MyTorrents')}</span>
              {featured.torrent_size > 0 && <span>· {humanizeSize(featured.torrent_size)}</span>}
              <span>
                · {playableFromTorrent(featured).length} {t('Videos')}
              </span>
            </BannerMeta>
            <BannerDescription>{fileName(featured.name || featured.title)}</BannerDescription>
            <BannerActions>
              <BannerButton onClick={() => quickPlay(featured)}>
                <PlayArrowIcon />
                {t('Play')}
              </BannerButton>
              <GhostButton onClick={() => setActiveTorrent(featured)}>
                <InfoOutlinedIcon />
                {t('Details')}
              </GhostButton>
            </BannerActions>
          </BannerContent>
        </BannerWrapper>
      )}

      <div style={{ paddingBottom: 60 }}>
        {rows.map(row => (
          <TorrentRow
            key={row.key}
            title={row.title}
            torrents={row.torrents}
            onView={setActiveTorrent}
            onQuickPlay={quickPlay}
          />
        ))}
      </div>

      {activeTorrent && <TorrentModal torrent={activeTorrent} onClose={() => setActiveTorrent(null)} />}

      {playing && (
        <VideoPlayer
          key={`${playing.torrent.hash}:${playing.file.id}`}
          title={getDisplayTitle(playing.torrent)}
          videoSrc={playing.videoSrc}
          downloadSrc={playing.downloadSrc}
          hls={playing.hls}
          initiallyOpen
          showTrigger={false}
          onClose={() => setPlaying(null)}
        />
      )}

      {isAddDialogOpen && <AddDialog handleClose={() => setIsAddDialogOpen(false)} />}
    </ShowcaseWrapper>
  )
}
