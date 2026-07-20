import { useParams, Link } from 'react-router-dom';
import daftarProduk from '../data/produk';

function DetailProduk() {
  const { id } = useParams();
  const produk = daftarProduk.find((p) => p.id === parseInt(id));

  if (!produk) {
    return <p>Produk tidak ditemukan.</p>;
  }

  return (
    <div>
      <h1>Detail Produk</h1>
      <h2>{produk.nama}</h2>
      <p>Harga: Rp{produk.harga.toLocaleString('id-ID')}</p>
      <Link to="/produk">← Kembali ke daftar produk</Link>
    </div>
  );
}

export default DetailProduk;