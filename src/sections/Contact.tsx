const Contact = () => {
  return (
    <section id="contact" className="section">
      <h2 className="title">Contact</h2>

      <div className="card space-y-6 text-lg">

        <div>
          <h3 className="text-cyan-400 font-bold mb-2">Email</h3>
          <p className="text-gray-300">
            yinyinmon1297@gmail.com
          </p>
        </div>

        <div>
          <h3 className="text-cyan-400 font-bold mb-2">LinkedIn</h3>
          <a
            className="text-gray-300"
            href="https://www.linkedin.com/in/yin-yin-mon-a41129167/"
          >
            View LinkedIn Profile
          </a>
        </div>

        <div>
          <h3 className="text-cyan-400 font-bold mb-2">GitHub</h3>
          <a
            className="text-gray-300"
            href="https://github.com/yinyinmon"
          >
            View GitHub Profile
          </a>
        </div>

      </div>
    </section>
  )
}

export default Contact