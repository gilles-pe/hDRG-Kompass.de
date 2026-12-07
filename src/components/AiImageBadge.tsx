type AiImageBadgeProps = {
  className?: string
}

function AiImageBadge({ className }: AiImageBadgeProps) {
  const classes = className ? `ai-image-badge ${className}` : 'ai-image-badge'
  return (
    <span className={classes}>
      KI-generiert
    </span>
  )
}

export default AiImageBadge
