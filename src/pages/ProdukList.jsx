import { Link } from 'react-router-dom';
import daftarProduk from '../data/produk';

function ProdukList() {
  return (
    <div>
      <h1>🛍️ Daftar Produk</h1>
      <ul>
        {daftarProduk.map((produk) => (
          <li key={produk.id}>
            <Link to={`/produk/${produk.id}`}>{produk.nama}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProdukList;