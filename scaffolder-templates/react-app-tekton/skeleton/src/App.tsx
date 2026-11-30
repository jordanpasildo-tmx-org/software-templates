import React from 'react';
import './App.css';

// Formats hyphen-separated application names (e.g. "tekton-auto-live") into capitalized words ("Tekton Auto Live")
function formatTitle(name: string): string {
  if (!name || name.startsWith('${{')) return 'Golden Path Application';
  return name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function App() {
  const rawComponentName = "${{ values.component_id }}";
  const appTitle = formatTitle(rawComponentName);
  const description = "${{ values.description }}";

  return (
    <div className="App">
      {/* Top Header Navigation */}
      <header className="app-top-header">
        <div className="header-container">
          <div className="header-left">
            <span className="golden-path-badge">Golden Path</span>
            <span className="app-name-title">{appTitle}</span>
          </div>
          <div className="header-right">
            <span className="platform-tag">Red Hat OpenShift</span>
          </div>
        </div>
      </header>

      {/* Main Hero Card */}
      <main className="app-main-content">
        <div className="content-card">
          <div className="badge-pill">Template Verified</div>
          <h1 className="hero-title">{appTitle}</h1>
          <p className="hero-subtitle">
            You are using the official <strong>Golden Path template</strong> for React TypeScript applications.
          </p>
          <p className="hero-description">
            {description && !description.startsWith('${{')
              ? description
              : 'Production-hardened React frontend scaffolded via Red Hat Developer Hub with in-cluster Tekton automation.'}
          </p>

          <div className="grid-features">
            <div className="feature-item">
              <span className="feature-icon">🛡️</span>
              <h3>Hardened Container</h3>
              <p>Multi-stage Red Hat UBI 9 Node.js build served by unprivileged Nginx on port 8080.</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">⚡</span>
              <h3>In-Cluster Automation</h3>
              <p>Native OpenShift Pipelines (Tekton) with zero reliance on external cloud runners.</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🧭</span>
              <h3>Single Pane of Glass</h3>
              <p>Pre-wired for real-time OpenShift Topology and CI/CD introspection inside RHDH.</p>
            </div>
          </div>

          <div className="footer-meta">
            <span>Component ID: <code>{rawComponentName}</code></span>
            <span>Environment: <strong>OpenShift Sandbox</strong></span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
