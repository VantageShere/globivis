export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="sticky top-0 z-50 flex justify-between items-center px-10 py-6 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <h1 className="text-3xl font-bold text-blue-500">
          Globivis
        </h1>

        <div className="flex gap-8 text-gray-300">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="#contact"
          className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
        >
          Book a Call
        </a>
      </nav>
      <section
        id="home"
        className="flex flex-col items-center justify-center text-center py-32 px-6"
      >
        <h2 className="text-6xl font-extrabold">
          Helping Businesses
          <span className="text-blue-500"> Make </span>
          Smarter Decisions
        </h2>

        <p className="mt-8 max-w-3xl text-xl text-gray-300">
          Globivis helps businesses make confident decisions through
          strategic consulting, trusted partnerships, practical insights,
          and carefully selected digital solutions that create lasting value.
        </p>

        <div className="mt-12 flex gap-6">
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl inline-block transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Book a Consultation
          </a>

          <a
            href="#services"
            className="border border-gray-600 px-8 py-4 rounded-xl inline-block hover:bg-slate-800 transition-colors"
          >
            Explore Services
          </a>
        </div>
      </section>
      <section id="about" className="bg-slate-900 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-4">
            Why Choose Globivis?
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mb-14">
            We work alongside businesses to identify opportunities,
            simplify decision-making, and connect them with trusted
            solutions that support sustainable growth.
          </p>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-4">
                🤝 Strategic Consulting
              </h3>

              <p className="text-gray-400">
                Practical guidance that helps businesses make informed
                decisions with confidence.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-4">
                🌍 Trusted Partnerships
              </h3>

              <p className="text-gray-400">
                Access carefully selected technologies, services,
                and business solutions through our trusted partner network.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-4">
                📈 Sustainable Growth
              </h3>

              <p className="text-gray-400">
                Long-term strategies designed to improve efficiency,
                resilience, and sustainable business growth.
              </p>
            </div>

          </div>

        </div>
      </section>
      <section id="services" className="bg-slate-950 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-4">
            What We Do
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mb-14">
            Globivis provides practical consulting, trusted partnerships,
            and carefully selected business solutions that help organisations
            grow with confidence.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-4">
                💼 Strategic Consulting
              </h3>

              <p className="text-gray-400">
                Business advice focused on improving decision-making,
                efficiency, and long-term growth.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-4">
                🤝 Business Partnerships
              </h3>

              <p className="text-gray-400">
                Access trusted products and professional services through
                carefully selected business partners.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-4">
                📊 Business Insights
              </h3>

              <p className="text-gray-400">
                Practical recommendations, research, and insights to help
                leaders make informed business decisions.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-4">
                💡 Digital Transformation
              </h3>

              <p className="text-gray-400">
                Helping businesses identify practical digital solutions, AI opportunities, and
                modern tools that improve efficiency without unnecessary complexity.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-4">
                🌍 Global Business Perspective
              </h3>

              <p className="text-gray-400">
                Solutions shaped by experience across multiple industries
                and international business environments.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-4">
                🚀 Growth Planning
              </h3>

              <p className="text-gray-400">
                Developing practical growth strategies that strengthen
                operations, improve performance, and create long-term value.
              </p>
            </div>

          </div>

        </div>
      </section>
      <section className="bg-white text-slate-900 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Who We Partner With
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto mb-12">
            We partner with ambitious organisations and business leaders
            who want to grow, improve performance,
            and make smarter strategic decisions.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

            <div className="rounded-xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              🏢
              <h3 className="font-semibold mt-3">Small & Medium Businesses</h3>
              <p className="mt-3 text-gray-600">
                Helping growing businesses improve operations,
                increase efficiency, and plan for sustainable success.
              </p>
            </div>

            <div className="rounded-xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              🚀
              <h3 className="font-semibold mt-3">Entrepreneurs & Startups</h3>
              <p className="mt-3 text-gray-600">
                Supporting founders with practical strategy,
                business planning, and growth guidance.
              </p>
            </div>

            <div className="rounded-xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              👨‍👩‍👧‍👦
              <h3 className="font-semibold mt-3">Family Businesses</h3>
              <p className="mt-3 text-gray-600">
                Assisting family-owned businesses with succession planning,
                strategic growth, and operational excellence.
              </p>
            </div>

            <div className="rounded-xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              🌍
              <h3 className="font-semibold mt-3">NGOs & Development Projects</h3>
              <p className="mt-3 text-gray-600">
                Supporting organisations that create social,
                economic, and community impact through
                practical strategy and sustainable planning.
              </p>
            </div>

            <div className="rounded-xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              🏢
              <h3 className="font-semibold mt-3">Corporate Teams</h3>
              <p className="mt-3 text-gray-600">
                Helping organisations improve decision-making,
                business performance, and operational efficiency.
              </p>
            </div>

            <div className="rounded-xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              📈
              <h3 className="font-semibold mt-3">Investors & Business Leaders</h3>
              <p className="mt-3 text-gray-600">
                Providing strategic insight, market perspective,
                and trusted advisory support for confident
                investment and business decisions.
              </p>
            </div>

          </div>
        </div>
      </section>
      <section className="bg-slate-950 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-4">
            How We Work
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mb-16">
            Every organisation is unique. We take the time to understand
            your goals, evaluate opportunities, and provide
            practical guidance that delivers lasting value.
          </p>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <div className="text-5xl mb-4">🔍</div>

              <h3 className="text-2xl font-semibold mb-4">
                Discover
              </h3>

              <p className="text-gray-400">
                We listen first, learning about your business,
                objectives, challenges, and opportunities.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <div className="text-5xl mb-4">📊</div>

              <h3 className="text-2xl font-semibold mb-4">
                Analyse
              </h3>

              <p className="text-gray-400">
                Together we identify priorities, evaluate options,
                and focus on practical solutions.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <div className="text-5xl mb-4">💡</div>

              <h3 className="text-2xl font-semibold mb-4">
                Advise
              </h3>

              <p className="text-gray-400">
                We provide strategic advice and connect you
                with trusted partners when appropriate.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
              <div className="text-5xl mb-4">🤝</div>

              <h3 className="text-2xl font-semibold mb-4">
                Support
              </h3>

              <p className="text-gray-400">
                We stay alongside you, helping turn ideas
                into measurable business progress.
              </p>
            </div>

          </div>

        </div>
      </section>
      <section className="bg-white text-slate-900 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-4">
            The Value We Deliver
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto mb-16">
            Our focus is not simply providing advice—it is helping organisations
            make better decisions, strengthen partnerships, and achieve
            sustainable business growth.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="rounded-xl border p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              <div className="text-5xl mb-4">📈</div>

              <h3 className="text-2xl font-semibold mb-4">
                Better Decisions
              </h3>

              <p className="text-gray-600">
                Practical recommendations based on strategy,
                experience, and business insight.
              </p>
            </div>

            <div className="rounded-xl border p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              <div className="text-5xl mb-4">🤝</div>

              <h3 className="text-2xl font-semibold mb-4">
                Trusted Connections
              </h3>

              <p className="text-gray-600">
                Access to carefully selected partners,
                services, and business opportunities.
              </p>
            </div>

            <div className="rounded-xl border p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              <div className="text-5xl mb-4">⚙️</div>

              <h3 className="text-2xl font-semibold mb-4">
                Improved Performance
              </h3>

              <p className="text-gray-600">
                Practical strategies that improve efficiency,
                resilience, and long-term performance.
              </p>
            </div>

            <div className="rounded-xl border p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
              <div className="text-5xl mb-4">🌱</div>

              <h3 className="text-2xl font-semibold mb-4">
                Sustainable Growth
              </h3>

              <p className="text-gray-600">
                Helping organisations grow with confidence
                through practical and informed decisions.
              </p>
            </div>

          </div>

        </div>
      </section>
      <section className="bg-blue-600 text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-5xl font-bold mb-6">
            Ready to Make Smarter Business Decisions?
          </h2>

          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Whether you're growing a business, exploring new opportunities,
            or looking for trusted strategic advice, Globivis is here to help.
          </p>

          <a
            href="#contact"
            className="inline-block bg-white text-blue-700 font-semibold px-10 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Book a Consultation
          </a>

        </div>
      </section>
      <footer
        id="contact"
        className="bg-slate-950 text-gray-400 py-16 px-6 border-t border-slate-800"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">

          <div>
            <h3 className="text-2xl font-bold text-blue-500 mb-4">
              Globivis
            </h3>

            <p>
              Helping organisations make smarter decisions through practical consulting,
              trusted partnerships, and sustainable growth.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              Services
            </h4>

            <ul className="space-y-2">
              <li>Strategic Consulting</li>
              <li>Business Partnerships</li>
              <li>Business Insights</li>
              <li>Growth Planning</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              Company
            </h4>

            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="hover:text-blue-400 transition-colors"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="hover:text-blue-400 transition-colors"
                >
                  Services
                </a>
              </li>


              <li>
                <a
                  href="#"
                  className="hover:text-blue-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              Get in Touch
            </h4>

            <p>Email:</p>
            <p>contact@globivis.com</p>

            <div className="mt-4">
              LinkedIn
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 text-center text-sm">
          © {new Date().getFullYear()} Globivis. All rights reserved.
        </div>
      </footer>
    </main>
  );
}