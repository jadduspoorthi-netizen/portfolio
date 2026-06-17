

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-5 scroll-mt-20"
    >

      {/* Top Left Profile */}
      <div className="absolute top-6 left-6 flex items-center gap-3">

        <img src={`${import.meta.env.BASE_URL}assets/profile.jpg`} alt="profile"
  className="w-40 h-40 rounded-full object-cover border-2 border-cyan-400 shadow-lg"
/>

        <h1 className="text-2xl font-bold text-cyan-400">
          Spoorthi
        </h1>

      </div>

      {/* Hero Content */}
      <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
        <span className="text-cyan-400">
          Welcome to my Portfolio
        </span>
      </h1>

      <p className="text-gray-300 text-lg md:text-2xl max-w-2xl">
        I am a web developer passionate about creating simple and modern websites.
      </p>

      <a
        href="#projects"
        className="mt-8 bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-xl text-lg font-semibold transition duration-300 inline-block"
      >
        View Projects
      </a>

    </section>
  );
}

export default Hero;