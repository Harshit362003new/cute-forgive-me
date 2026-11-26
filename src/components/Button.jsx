import './Button.css'

export default function Button({ variant = 'forgive', className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={`btn btn-${variant}${className ? ` ${className}` : ''}`}
      {...props}
    >
      {children}
    </button>
  )
}
