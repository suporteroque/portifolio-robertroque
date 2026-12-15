import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  title: string
  retryLabel: string
  children: ReactNode
}

/** Evita que uma falha em uma demonstração derrube todo o portfólio. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Falha ao renderizar a demonstração', error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-slate-700 dark:text-slate-300">{this.props.title}</p>
        <button
          type="button"
          className="mt-6 rounded-xl border border-slate-300 px-4 py-2 text-sm dark:border-white/15"
          onClick={() => this.setState({ failed: false })}
        >
          {this.props.retryLabel}
        </button>
      </div>
    )
  }
}
