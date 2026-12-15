import type { Photo as PhotoData } from '../../types'

interface Props {
  photo?: PhotoData
  alt: string
  className?: string
  /** CSS aspect-ratio, e.g. "4 / 3". */
  ratio?: string
  credit?: boolean
  priority?: boolean
  sizes?: string
  caption?: React.ReactNode
}

export function Photo({ photo, alt, className = '', ratio = '4 / 3', credit = false, priority = false, sizes, caption }: Props) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="photo" style={{ aspectRatio: ratio }}>
        {photo && (
          <img
            src={photo.url}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            sizes={sizes}
          />
        )}
      </div>
      {(caption || (credit && photo)) && (
        <figcaption className="mt-xs grid gap-3xs">
          {caption}
          {credit && photo && <PhotoCredit photo={photo} />}
        </figcaption>
      )}
    </figure>
  )
}

export function PhotoCredit({ photo }: { photo: PhotoData }) {
  return (
    <span className="credit">
      Photo: <a href={photo.page} target="_blank" rel="noreferrer">{photo.author}</a>, {photo.license}, Wikimedia Commons
    </span>
  )
}
