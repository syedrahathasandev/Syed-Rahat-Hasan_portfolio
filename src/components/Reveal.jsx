import { useInView } from '../hooks/useInView';

export default function Reveal({
  variant = 'fade-up',
  delay = 0,
  className = '',
  as: Tag = 'div',
  children,
}) {
  const [ref, isVisible] = useInView();

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
