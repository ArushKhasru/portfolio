export default function Picture({ image, className = '', eager = false }) {
  return (
    <img
      className={`picture ${className}`}
      src={image.src}
      alt={image.alt}
      width="1600"
      height="1000"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
