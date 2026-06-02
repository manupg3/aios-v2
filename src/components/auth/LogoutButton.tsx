'use client'

type Props = {
  action: () => Promise<void>
  className?: string
  label?: string
}

export function LogoutButton({ action, className, label = 'Salir' }: Props) {
  return (
    <form action={action}>
      <button type="submit" className={className}>
        {label}
      </button>
    </form>
  )
}
