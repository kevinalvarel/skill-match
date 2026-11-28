import { ArrowRight, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const placeholderCompanies = [
  "[LOGO MITRA 1]",
  "[LOGO MITRA 2]",
  "[LOGO MITRA 3]",
  "[LOGO MITRA 4]",
  "[LOGO MITRA 5]",
];

export default function AuthPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-white text-neutral-950">
      {/* Latar gradasi halus di sisi kanan mengikuti referensi visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 right-[-10%] h-[540px] w-[640px] rounded-full bg-rose-300/45 blur-[120px]" />
        <div className="absolute top-[28%] right-[12%] h-[420px] w-[460px] rounded-full bg-orange-200/50 blur-[110px]" />
        <div className="absolute -bottom-32 right-[4%] h-[480px] w-[580px] rounded-full bg-violet-300/45 blur-[130px]" />
      </div>

      <main className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-12 px-6 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
        {/* Kolom Kiri: Headline & Pengenalan */}
        <section className="flex flex-col items-start gap-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-xs">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-neutral-900"
            />
            <span>Platform rekrutmen terpadu SkillMatch</span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-neutral-950 sm:text-5xl lg:text-[3.5rem]">
            Satu ruang untuk{" "}
            <span className="block">
              kelola{" "}
              <span className="bg-linear-to-r from-orange-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
                karier Anda.
              </span>
            </span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-neutral-600 sm:text-lg">
            Masuk untuk melamar lowongan aktif, memantau progres seleksi secara
            transparan, dan terhubung langsung dengan tim HR.
          </p>
        </section>

        {/* Kolom Kanan: Kartu Form Autentikasi */}
        <section
          aria-label="Formulir autentikasi"
          className="w-full lg:col-span-5"
        >
          <div className="rounded-3xl bg-white/65 p-2 shadow-xl shadow-neutral-900/5 ring-1 ring-neutral-200/80 backdrop-blur-sm">
            <Card className="rounded-2xl border-0 bg-white py-6 shadow-none ring-1 ring-neutral-100 sm:py-8">
              <CardContent className="flex flex-col gap-5 px-6 sm:px-8">
                <div className="flex flex-col gap-1">
                  <h2 className="text-xl font-bold tracking-tight text-neutral-950">
                    Masuk ke akun Anda
                  </h2>
                  <p className="text-sm text-neutral-500">
                    Gunakan akun sosial atau email kerja Anda.
                  </p>
                </div>

                {/* // TODO: Hubungkan tombol OAuth dengan provider autentikasi */}
                <div className="flex flex-col gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11 w-full cursor-pointer justify-center gap-2.5 rounded-lg border-neutral-200 bg-white text-sm font-medium text-neutral-800 hover:bg-neutral-50"
                  >
                    <svg
                      aria-hidden="true"
                      className="size-4 shrink-0"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    <span>Lanjutkan dengan Google</span>
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="h-11 w-full cursor-pointer justify-center gap-2.5 rounded-lg border-neutral-200 bg-white text-sm font-medium text-neutral-800 hover:bg-neutral-50"
                  >
                    <svg
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-neutral-900"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    <span>Lanjutkan dengan GitHub</span>
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  <Separator className="flex-1" />
                  <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                    Atau
                  </span>
                  <Separator className="flex-1" />
                </div>

                {/* // TODO: Tambahkan validasi dan handler submit form autentikasi */}
                <form className="flex flex-col gap-4" noValidate>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="auth-email"
                      className="text-xs font-medium text-neutral-800"
                    >
                      Email kerja
                    </label>
                    <Input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      placeholder="anda@perusahaan.com"
                      className="h-11 rounded-lg border-neutral-200 bg-white px-3 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="auth-password"
                      className="text-xs font-medium text-neutral-800"
                    >
                      Kata sandi
                    </label>
                    <div className="relative flex items-center">
                      <Input
                        id="auth-password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Minimal 8 karakter"
                        className="h-11 rounded-lg border-neutral-200 bg-white pr-11 pl-3 text-sm"
                      />
                      {/* // TODO: Tambahkan toggle show/hide kata sandi */}
                      <button
                        type="button"
                        aria-label="Tampilkan kata sandi"
                        className="absolute right-1.5 flex size-8 cursor-pointer items-center justify-center rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800 focus-visible:outline-2 focus-visible:outline-neutral-900"
                      >
                        <Eye className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="mt-1 h-11 w-full cursor-pointer rounded-lg bg-neutral-950 text-sm font-medium text-white hover:bg-neutral-800"
                  >
                    <span>Masuk Sekarang</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </form>

                {/* // TODO: Arahkan tautan ke halaman Syarat & Kebijakan Privasi */}
                <p className="text-center text-xs leading-relaxed text-neutral-500">
                  Dengan melanjutkan, Anda menyetujui{" "}
                  <a
                    href="#syarat"
                    className="font-medium text-neutral-800 underline underline-offset-4 hover:text-neutral-950"
                  >
                    Syarat & Ketentuan
                  </a>{" "}
                  dan{" "}
                  <a
                    href="#privasi"
                    className="font-medium text-neutral-800 underline underline-offset-4 hover:text-neutral-950"
                  >
                    Kebijakan Privasi
                  </a>{" "}
                  SkillMatch.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Bar Logo Perusahaan Placeholder */}
      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 pb-10 pt-4">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Mitra Perusahaan
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {placeholderCompanies.map((placeholder) => (
            <div
              key={placeholder}
              className="flex items-center gap-2 rounded-md border border-dashed border-neutral-300 bg-white/60 px-3 py-1.5 text-xs font-semibold tracking-wide text-neutral-500"
            >
              <span
                aria-hidden="true"
                className="size-3.5 rounded-xs bg-neutral-300"
              />
              <span>{placeholder}</span>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}

