const certifications = [
  'Advanced Playwright Techniques',
  'GitLab CI/CD',
  'Robot Framework Automation',
  'Postman API Testing',
  'Scrum Master Certification',
  'Mobile Testing with Appium',
  'Selenium C# Automation',
]

const Certifications = () => {
  return (
    <section className="section">
      <h2 className="title">Certifications</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((item) => (
          <div key={item} className="card">
            <p className="text-gray-300 font-semibold">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Certifications