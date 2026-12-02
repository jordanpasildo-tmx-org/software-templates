import React from 'react';
import './App.css';

// Formats hyphen-separated names (e.g. "tekton-pure-demo") into capitalized words ("Tekton Pure Demo")
function formatTitle(name: string): string {
  if (!name) return 'Application';
  return name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function App() {
  const rawComponentName = "${{ values.component_id }}";
  const appTitle = formatTitle(rawComponentName);

  return (
    <div className="App">
      {/* Title at the top of the screen */}
      <header className="App-header">
        <h1 className="App-title">{appTitle}</h1>
      </header>

      {/* Simple Golden Path Content */}
      <main className="App-main">
        <div className="App-card">
          <p className="Golden-path-badge">Golden Path</p>
          <h2>You are using the golden path</h2>
          <p className="App-description">
            This microservice was scaffolded through Red Hat Developer Hub with automated in-cluster Tekton CI/CD.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
