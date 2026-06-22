// Drop-in image holder. When `src` is set it renders the image (object-fit
// cover); otherwise it shows a labelled placeholder so the layout still reads.
export default function ImageSlot({ src, placeholder, radius = 6, style }) {
  const base = {
    width: '100%',
    height: '100%',
    borderRadius: `${radius}px`,
    overflow: 'hidden',
    ...style,
  }

  if (src) {
    return (
      <div style={base}>
        <img
          src={src}
          alt={placeholder || ''}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
    )
  }

  return (
    <div
      style={{
        ...base,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '16px',
        background:
          'repeating-linear-gradient(45deg,#141418,#141418 12px,#17171c 12px,#17171c 24px)',
        border: '1px dashed rgba(245,245,240,.18)',
        color: 'rgba(245,245,240,.4)',
        fontSize: '12px',
        letterSpacing: '.16em',
        textTransform: 'uppercase',
      }}
    >
      <span>{placeholder || 'Image'}</span>
    </div>
  )
}
