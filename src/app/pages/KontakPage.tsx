import { useState } from "react";
import { Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageHeader } from "../components/PageHeader";
import { LeafletMap } from "../components/LeafletMap";
import { officialContact } from "../data/siteData";
import { submitStrapi } from "../../lib/strapi";

const contactSchema = z.object({
  nama: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.string().email("Email tidak valid"),
  telepon: z.string().optional(),
  subjek: z.string().min(1, "Subjek wajib diisi"),
  pesan: z.string().min(20, "Pesan minimal 20 karakter"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function KontakPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      nama: "",
      email: "",
      telepon: "",
      subjek: "",
      pesan: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError(false);
    const response = await submitStrapi("pesan-kontaks", values);

    if (!response) {
      setSubmitError(true);
      return;
    }

    setSubmitted(true);
    reset();
  };

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Kontak"
        subtitle="Hubungi sekretariat PODSI untuk informasi organisasi, media, pembinaan, dan kegiatan resmi."
        breadcrumbs={[{ label: "Kontak" }]}
        backgroundImage="https://images.unsplash.com/photo-1501117251959-59533d62881e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <section className="bg-slate-50 py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
            <div className="space-y-6">
              <div className="rounded-3xl bg-[#112b56] p-6 text-white">
                <h2 className="font-['Bebas_Neue'] text-3xl tracking-wider">Sekretariat PODSI</h2>
                <div className="mt-6 space-y-5 text-sm text-slate-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-[#D4AF37]" />
                    <span>{officialContact.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#D4AF37]" />
                    <span>{officialContact.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#D4AF37]" />
                    <span>{officialContact.email}</span>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                  Respons administrasi pada hari kerja umumnya 1-2 hari. Untuk koordinasi event, mohon sertakan subjek yang jelas.
                </div>
                <div className="mt-6 flex gap-3">
                  {[Instagram, Youtube].map((Icon, index) => (
                    <a key={index} href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#D4AF37] hover:text-[#112b56]">
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-6 py-5">
                  <h3 className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E]">Peta Lokasi</h3>
                  <p className="mt-2 text-sm text-slate-500">Lokasi sekretariat pusat untuk kunjungan resmi dan koordinasi langsung.</p>
                </div>
                <LeafletMap lat={officialContact.mapsLat} lng={officialContact.mapsLng} name="Sekretariat PODSI" />
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
              <div className="max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">Public Form</p>
                <h2 className="mt-3 font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E] md:text-4xl">Hubungi Kami</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">Form ini meniru alur kontak publik sampai integrasi backend siap disambungkan.</p>
              </div>
              <form
                className="mt-8 grid gap-5"
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Nama
                    <input {...register("nama")} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm normal-case tracking-normal text-slate-900 outline-none transition focus:border-[#D4AF37]" placeholder="Nama lengkap" />
                    {errors.nama && <span className="text-[11px] text-red-600">{errors.nama.message}</span>}
                  </label>
                  <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email
                    <input {...register("email")} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm normal-case tracking-normal text-slate-900 outline-none transition focus:border-[#D4AF37]" placeholder="Alamat email" type="email" />
                    {errors.email && <span className="text-[11px] text-red-600">{errors.email.message}</span>}
                  </label>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Telepon
                    <input {...register("telepon")} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm normal-case tracking-normal text-slate-900 outline-none transition focus:border-[#D4AF37]" placeholder="Opsional" />
                  </label>
                  <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Subjek
                    <input {...register("subjek")} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm normal-case tracking-normal text-slate-900 outline-none transition focus:border-[#D4AF37]" placeholder="Subjek pesan" />
                    {errors.subjek && <span className="text-[11px] text-red-600">{errors.subjek.message}</span>}
                  </label>
                </div>
                <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Pesan
                  <textarea {...register("pesan")} className="min-h-40 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm normal-case tracking-normal text-slate-900 outline-none transition focus:border-[#D4AF37]" placeholder="Tulis kebutuhan atau pertanyaan Anda" />
                  {errors.pesan && <span className="text-[11px] text-red-600">{errors.pesan.message}</span>}
                </label>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-400">Form ini dikirim ke Strapi collection `pesan-kontaks` saat CMS sudah aktif.</p>
                  <button disabled={isSubmitting} className="rounded-2xl bg-[#1B2E5E] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#D4AF37] hover:text-[#1B2E5E] disabled:cursor-not-allowed disabled:opacity-60">
                    {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                  </button>
                </div>
              </form>
              {submitted && <p className="mt-4 text-sm font-medium text-emerald-600">Pesan berhasil dikirim ke Strapi.</p>}
              {submitError && <p className="mt-4 text-sm font-medium text-red-600">Belum bisa mengirim ke Strapi. Pastikan `VITE_STRAPI_URL` aktif dan collection `pesan-kontaks` sudah dibuat.</p>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
