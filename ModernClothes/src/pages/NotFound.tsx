import { Compass } from "lucide-react";
import { EmptyState } from "../components/common/EmptyState";

export default function NotFound() {
  return <EmptyState icon={<Compass size={30} />} title="Halaman tidak ditemukan" text="Alamat yang Anda tuju tidak tersedia atau sudah dipindahkan." actionLabel="Kembali ke Beranda" actionTo="/" />;
}
