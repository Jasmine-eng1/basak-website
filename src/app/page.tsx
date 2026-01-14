import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <section className="relative w-full h-[100vh]">
        <Image
          src="/basakkkk.jpg"
          alt="Arka plan"
          fill
          className="object-cover brightness-75"
          priority
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
          <h1 className="text-4xl sm:text-6xl font-extrabold drop-shadow-lg">
            Başak ÖNEN ile Sağlıklı Diyet!
          </h1>

          <a
            href="#services"
            className="mt-8 bg-white text-black px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-200 transition"
          >
            Hizmetlerime Göz At
          </a>
        </div>
      </section>

      {/* HAKKIMDA */}
      <section className="w-full py-20 bg-white text-black" id="about">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          
          <Image
            src="/dietitian.jpg"
            width={500}
            height={500}
            alt="Diyetisyen Fotoğrafı"
            className="rounded-xl object-cover shadow-lg"
          />

          <div>
            <h2 className="text-3xl font-bold mb-4">Hakkımda</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Sağlıklı beslenme, sürdürülebilir alışkanlıklar ve kişiye özel programlarla
              danışanlarıma en uygun çözümleri sunuyorum. Bilimsel yaklaşım ve modern yöntemlerle
              hedeflerinize ulaşmanıza yardımcı oluyorum.
            </p>
          </div>
        </div>
      </section>

      {/* HİZMETLER */}
      <section className="w-full py-20 bg-gray-50" id="services">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">Hizmetlerim</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Kilo Verme Programı", icon: "🥗" },
              { title: "Online Danışmanlık", icon: "💻" },
              { title: "Detoks ve Arınma", icon: "🍏" },
              { title: "Sporcu Beslenmesi", icon: "🏋️" },
              { title: "Kilo Alma Programı", icon: "🍞" },
              { title: "Kişiye Özel Diyet", icon: "📋" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition cursor-pointer border"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">
                  Kişiye özel değerlendirmelerle hazırlanmış profesyonel içerik.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
