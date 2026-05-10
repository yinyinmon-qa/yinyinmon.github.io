const Testing = () => {
  return (
    <section id="testing" className="section">
      <h2 className="title">Test Strategy & QA Process</h2>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="card">
          <h3 className="text-xl font-bold mb-4 text-cyan-400">
            Testing Types
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li>Functional Testing</li>
            <li>Regression Testing</li>
            <li>Integration Testing</li>
            <li>Smoke Testing</li>
            <li>UAT Testing</li>
            <li>E2E Testing</li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold mb-4 text-cyan-400">
            QA Process
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li>Requirement Analysis</li>
            <li>Test Planning</li>
            <li>Test Case Design</li>
            <li>Execution & Reporting</li>
            <li>Defect Management</li>
            <li>Automation & CI/CD</li>
          </ul>
        </div>

      </div>
    </section>
  )
}

export default Testing