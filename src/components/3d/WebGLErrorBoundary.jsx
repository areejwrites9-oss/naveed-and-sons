import { Component } from 'react'

/**
 * Error boundary around WebGL Canvas trees so any GPU/driver error falls back
 * gracefully to the standard 2D website without crashing the UI.
 */
export default class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null
    }
    return this.props.children
  }
}
