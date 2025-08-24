
import React from 'react'
import Image from 'next/image';

import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/">
     <div style={{ textAlign: "center" }}>
  <img
    src="/hero/bengkelaan.png" // Ganti ini dengan path gambar logomu
    alt="Ikko Awinata Logo"
    style={{ height: "65px" }} // Sesuaikan ukuran gambar
  />
</div>

    </Link>
  );
}

export default Logo;
