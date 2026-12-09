import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'outline' | 'ghost'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  icon?: ReactNode
  children: ReactNode
}

/**
 * Botón base reutilizable de la invitación. Centraliza la estética
 * (dorado suave, bordes redondeados) para que ningún componente de
 * sección defina su propio botón desde cero.
 */
export function Button({ variant = 'primary', icon, children, className, ...rest }: ButtonProps) {
  const variantClass = styles[variant]
  const combinedClassName = [styles.button, variantClass, className].filter(Boolean).join(' ')

  return (
    <button className={combinedClassName} type="button" {...rest}>
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </button>
  )
}
