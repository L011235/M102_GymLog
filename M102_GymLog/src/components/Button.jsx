import { Link } from 'react-router'

// variant: primary | secondary | danger. to를 주면 링크로 동작한다.
export default function Button({ variant = 'primary', isLoading = false, to, children, ...rest }) {
  const className = `button button-${variant}`
  if (to) {
    return (
      <Link className={className} to={to} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" {...rest} className={className} disabled={isLoading || rest.disabled}>
      {isLoading && <span className="spinner spinner-small" aria-hidden="true" />}
      {children}
    </button>
  )
}
