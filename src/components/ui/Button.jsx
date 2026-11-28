import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

// <Button to="/about">   internal page
// <Button href="https://...">   external link, tel:, mailto:
// <Button onClick={...}>   plain button
// variant: primary | light | blue | outline
export default function Button({ to, href, variant = 'primary', icon, children, className = '', ...rest }) {
  const cls = `btn btn-${variant} ${className}`.trim()
  const content = (
    <>
      {icon && <Icon name={icon} size={18} strokeWidth={2} />}
      {children}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    )
  }
  return <button type="button" className={cls} {...rest}>{content}</button>
}
