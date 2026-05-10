import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6 bg-gradient-to-b from-slate-950 to-slate-900">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-6xl md:text-7xl font-bold mb-6">
          Yin Yin Mon
        </h1>

        <h2 className="text-2xl md:text-3xl text-cyan-400 mb-6">
          Senior Software Quality Assurance Engineer
        </h2>

        <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-8">
          6+ years of experience in Manual and Automation Testing,
          Playwright, Robot Framework, API Testing, Performance Testing,
          Banking Systems, Enterprise Applications, and CI/CD pipelines.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <a
            href="/resume.pdf"
            download
            className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-2xl font-semibold"
          >
            Download Resume
          </a>

          <a
            href="https://github.com/yinyinmon"
            className="border border-cyan-500 px-8 py-4 rounded-2xl"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/yin-yin-mon-a41129167/"
            className="border border-cyan-500 px-8 py-4 rounded-2xl"
          >
            LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero