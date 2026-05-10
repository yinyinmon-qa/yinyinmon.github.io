const Projects = () => {
  return (
    <section id="projects" className="section">
      <h2 className="title">Automation Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="card">
          <h3 className="text-2xl font-bold mb-4 text-cyan-400">
            Playwright E2E Framework
          </h3>

          <p className="text-gray-300 leading-8">
            Built scalable Playwright TypeScript automation framework
            using Page Object Model architecture with reusable utilities,
            API helpers, environment configuration, CI/CD integration,
            screenshots, videos, and HTML reporting.
          </p>
        </div>

        <div className="card">
          <h3 className="text-2xl font-bold mb-4 text-cyan-400">
            Robot Framework Automation
          </h3>

          <p className="text-gray-300 leading-8">
            Developed automation regression suites using Robot Framework,
            Selenium, and Python for enterprise web applications.
          </p>
        </div>

        <div className="card">
          <h3 className="text-2xl font-bold mb-4 text-cyan-400">
            API Automation Testing
          </h3>

          <p className="text-gray-300 leading-8">
            Performed REST API validation using Postman collections,
            authorization testing, response validation,
            and automated API workflows.
          </p>
        </div>

        <div className="card">
          <h3 className="text-2xl font-bold mb-4 text-cyan-400">
            Performance Testing
          </h3>

          <p className="text-gray-300 leading-8">
            Conducted load and stress testing using Apache JMeter,
            analyzing TPS, response time, and scalability metrics.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Projects