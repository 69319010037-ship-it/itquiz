function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-r from-blue-950 via-blue-800 to-sky-600 text-white"
    >
      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center">

        <div className="flex-1">

          <p className="uppercase tracking-[5px] text-yellow-300 font-semibold">
            Football Superstar
          </p>

          <h1 className="text-6xl font-extrabold mt-4">
            Kylian
            <br />
            Mbappé
          </h1>

          <p className="mt-6 text-lg text-blue-100 leading-8">
            นักฟุตบอลทีมชาติฝรั่งเศส
            ที่ได้รับการยอมรับว่าเป็นหนึ่งในนักเตะที่ดีที่สุดของโลก
            ด้วยความเร็ว การจบสกอร์ และทักษะการเล่นอันโดดเด่น
          </p>

          <a
            href="#profile"
            className="inline-block mt-8 bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold hover:bg-yellow-300"
          >
            View Profile
          </a>

        </div>

        <div className="flex-1 flex justify-center mt-10 md:mt-0">

          <img
            src="/images/mbappe.png"
            alt="Mbappe"
            className="w-80 md:w-[430px]"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;