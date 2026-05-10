const skills = [
  'Manual Testing',
  'Regression Testing',
  'Integration Testing',
  'Playwright',
  'Robot Framework',
  'Selenium',
  'CodedUI',
  'Postman',
  'JMeter',
  'GitLab CI/CD',
  'SQL',
  'Jira',
  'API Testing',
  'Performance Testing',
  'Mobile Testing',
  'Agile Scrum',
]

const Skills = () => {
  return (
    <section id="skills" className="section">
      <h2 className="title">QA Skills</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="card text-center font-semibold"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills