export const LEGAL_CONTENT = {
  privacy: {
    title: "Kebijakan Privasi",
    content: `
      <div class="space-y-4 text-slate-600 leading-relaxed">
        <p><strong>Terakhir Diperbarui: 9 Mei 2026</strong></p>
        
        <section>
          <h3 class="text-slate-900 font-bold mb-2">1. Pengantar</h3>
          <p>Kebijakan Privasi ini menjelaskan bagaimana BizTranslate ("Kami") mengelola informasi Anda saat menggunakan aplikasi ini. Kami berkomitmen untuk melindungi kerahasiaan data teknis dan komunikasi bisnis Anda.</p>
        </section>

        <section>
          <h3 class="text-slate-900 font-bold mb-2">2. Data yang Kami Proses</h3>
          <ul class="list-disc ml-5 space-y-1">
            <li><strong>Input Pengguna:</strong> Teks teknis, log, atau data yang Anda masukkan untuk diterjemahkan.</li>
            <li><strong>Riwayat Lokal:</strong> Data riwayat terjemahan disimpan secara eksklusif di penyimpanan lokal (Local Storage) browser Anda. Kami tidak menyimpan database permanen atas input Anda di server kami.</li>
          </ul>
        </section>

        <section>
          <h3 class="text-slate-900 font-bold mb-2">3. Penggunaan API Pihak Ketiga</h3>
          <p>Aplikasi ini menggunakan layanan <strong>Google Gemini API</strong> untuk pemrosesan bahasa alami. Data yang Anda kirimkan diproses secara temporer oleh infrastruktur Google sesuai dengan kebijakan privasi Google Cloud AI.</p>
        </section>

        <section>
          <h3 class="text-slate-900 font-bold mb-2">4. Keamanan Data</h3>
          <p>Kami menggunakan enkripsi protokol transfer (HTTPS) untuk memastikan data tidak dapat disadap saat dikirimkan dari perangkat Anda ke server pemrosesan.</p>
        </section>

        <section>
          <h3 class="text-slate-900 font-bold mb-2">5. Hak Pengguna</h3>
          <p>Anda berhak menghapus seluruh riwayat data lokal Anda kapan saja melalui tombol 'Reset Console' atau dengan membersihkan cache browser Anda.</p>
        </section>
      </div>
    `
  },
  compliance: {
    title: "Kepatuhan & Ketentuan Hukum",
    content: `
      <div class="space-y-4 text-slate-600 leading-relaxed">
        <p><strong>Standar Kepatuhan BizTranslate v4.0</strong></p>

        <section>
          <h3 class="text-slate-900 font-bold mb-2">1. Kepatuhan UU PDP</h3>
          <p>Platform ini dirancang dengan prinsip <em>Privacy by Design</em>, selaras dengan ketentuan Undang-Undang Pelindungan Data Pribadi (UU PDP) Republik Indonesia No. 27 Tahun 2022.</p>
        </section>

        <section>
          <h3 class="text-slate-900 font-bold mb-2">2. Batasan Tanggung Jawab (Disclaimer)</h3>
          <p>Hasil terjemahan dihasilkan oleh Kecerdasan Buatan (AI). Meskipun kami berupaya mencapai akurasi tertinggi, Kami tidak bertanggung jawab atas segala kerugian strategis atau operasional yang timbul akibat kesalahan interpretasi oleh model AI.</p>
        </section>

        <section>
          <h3 class="text-slate-900 font-bold mb-2">3. Integritas Data Perusahaan</h3>
          <p>Pengguna disarankan untuk tidak memasukkan rahasia negara atau data pribadi sensitif (seperti NIK atau Password) ke dalam prompt chat. Kebijakan internal perusahaan Anda tetap berlaku sepenuhnya saat menggunakan alat ini.</p>
        </section>

        <section>
          <h3 class="text-slate-900 font-bold mb-2">4. Lisensi Penggunaan</h3>
          <p>Aplikasi ini disediakan "sebagaimana adanya" (as-is) untuk membantu bridging komunikasi antara departemen IT dan Manajerial.</p>
        </section>
      </div>
    `
  }
};
