"use client";
import { useState } from "react";

export default function IletisimPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.currentTarget);

    const res = await fetch("/api/send-mail", {
      method: "POST",
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        message: form.get("message"),
      }),
    });

    setLoading(false);
    if (res.ok) {
      setDone(true);
      (e.target as HTMLFormElement).reset();
    }
  }

  return (
    <div className="w-full py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">

        {/* BAŞLIK */}
        <h1 className="text-4xl font-bold text-center mb-8">İletişim</h1>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Sorularınız, randevu talepleriniz veya bilgi almak için benimle iletişime geçebilirsiniz.
        </p>

        <div className="grid md:grid-cols-2 gap-14 items-start">

          {/* İLETİŞİM BİLGİLERİ */}
          <div className="space-y-6 bg-white p-8 rounded-xl shadow">
            <h2 className="text-2xl font-semibold mb-4">İletişim Bilgileri</h2>

            <div>
              <p className="font-semibold text-gray-800">Telefon:</p>
              <p className="text-gray-600">+90 555 000 00 00</p>
            </div>

            <div>
              <p className="font-semibold text-gray-800">E-posta:</p>
              <p className="text-gray-600">info@diyetisyenbasak.com</p>
            </div>

            <div>
              <p className="font-semibold text-gray-800">Adres:</p>
              <p className="text-gray-600">
                İstanbul - Kadıköy <br />
                Örnek Mahallesi, Danışmanlık Merkezi
              </p>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-gray-800 mb-2">Çalışma Saatleri:</h3>
              <p className="text-gray-600">Pazartesi – Cumartesi: 10:00 - 19:00</p>
            </div>
          </div>

          {/* FORM */}
          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-2xl font-semibold mb-6">İletişim Formu</h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-gray-700 mb-2">Ad Soyad</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Adınızı yazın"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">E-posta</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="E-posta adresiniz"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Mesajınız</label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Mesajınızı yazın"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
              >
                {loading ? "Gönderiliyor..." : "Gönder"}
              </button>

              {done && (
                <p className="text-green-600 font-semibold pt-2 text-center">
                  Mesajınız başarıyla gönderildi! 🎉
                </p>
              )}
            </form>
          </div>
        </div>

        {/* HARİTA */}
        <div className="mt-20">
          <h2 className="text-2xl font-semibold text-center mb-6">Konum</h2>

          <div className="w-full h-80 rounded-xl overflow-hidden shadow">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.1234567!2d29.025!3d41.023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cabcd1234567!2sKad%C4%B1k%C3%B6y!5e0!3m2!1str!2str!4v1700000000000!"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}
