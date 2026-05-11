import './Button.css'

function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button className={`button button-${variant} ${className}`.trim()} {...props}>
      <span>{children}</span>
    </button>
  )
}

export default Button
