type Props = {
  name: 'github' | 'linkedin'
  size?: number
}

export default function BrandIcon({ name, size = 16 }: Props) {
  return (
    <span
      aria-hidden
      className="inline-block shrink-0 bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
      style={{ width: size, height: size, maskImage: `url('/icons/${name}.svg')` }}
    />
  )
}
