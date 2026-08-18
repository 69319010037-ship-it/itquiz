function Profile() {
  return (
    <section
      id="profile"
      className="bg-gray-100 py-20"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-900">
          Player Profile
        </h2>

        <p className="text-center text-gray-500 mt-3 mb-12">
          ข้อมูลส่วนตัวของ Kylian Mbappé
        </p>

        <div className="bg-white rounded-3xl shadow-xl p-10">

          <div className="grid md:grid-cols-2 gap-8">

            <div>

              <img
                src="/images/mbappe.png"
                alt="Mbappe"
                className="rounded-xl mx-auto"
              />

            </div>

            <div>

              <h3 className="text-3xl font-bold text-blue-900">
                Kylian Mbappé
              </h3>

              <div className="mt-8 space-y-3">

                <p><strong>Full Name :</strong> Kylian Mbappé Lottin</p>

                <p><strong>Date of Birth :</strong> 20 December 1998</p>

                <p><strong>Nationality :</strong> France 🇫🇷</p>

                <p><strong>Height :</strong> 178 cm</p>

                <p><strong>Position :</strong> Forward</p>

                <p><strong>Current Club :</strong> Real Madrid</p>

              </div>

            </div>

          </div>

          <div className="mt-12">

            <h3 className="text-2xl font-bold text-blue-900">
              About
            </h3>

            <p className="text-gray-600 leading-8 mt-4">
              Mbappé เป็นนักฟุตบอลชาวฝรั่งเศสที่มีชื่อเสียงระดับโลก
              โดดเด่นด้านความเร็ว การเลี้ยงบอล และการจบสกอร์
              เคยพาทีมชาติฝรั่งเศสคว้าแชมป์ฟุตบอลโลกปี 2018
              และได้รับรางวัลส่วนตัวอีกมากมาย
            </p>

          </div>

          <div className="mt-10">

            <h3 className="text-2xl font-bold text-blue-900 mb-4">
              Achievements
            </h3>

            <ul className="space-y-2">

              <li>🏆 FIFA World Cup Champion (2018)</li>

              <li>🏆 FIFA World Cup Golden Boot (2022)</li>

              <li>🏆 UEFA Nations League Champion</li>

              <li>🏆 Ligue 1 Champion</li>

              <li>🏆 Golden Boy Award</li>

            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Profile;