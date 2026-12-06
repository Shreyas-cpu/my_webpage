import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; fallback?: ReactNode }

/** Swallows render errors from optional visual layers (e.g. WebGL). `fallback={null}` renders nothing. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('[ErrorBoundary]', error)
  }

  render() {
    if (this.state.failed) return 'fallback' in this.props ? this.props.fallback : null
    return this.props.children
  }
}
