import { classes } from '../styles.js'
import { NavBody, ThemeSlot } from './Sidebar.jsx'

export function Drawer({ open, onClose }) {
  return (
    <>
      <div
        class={`${classes.overlay}${open ? ' ' + classes.overlayOn : ''}`}
        onClick={onClose}
      />
      <div
        class={`${classes.drawer}${open ? ' ' + classes.drawerOn : ''}`}
        id="site-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        aria-hidden={open ? 'false' : 'true'}
        inert={open ? undefined : true}
      >
        <button
          type="button"
          class={classes.drawerClose}
          aria-label="Close navigation"
          onClick={onClose}
        >
          Close
        </button>
        <NavBody onNavigate={onClose} />
        <ThemeSlot />
      </div>
    </>
  )
}
