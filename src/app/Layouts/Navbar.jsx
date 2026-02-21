import Image from "next/image";
import React from "react";
import Logo from "../../../public/images/logo/logo.png";
import Link from "next/link";

function Navbar() {
  return (
    <div className="">
      <div className="flex items-center justify-center">
        <ul className="flex gap-20 text-black">
         {list1.map((item,index)=>(
            <Link key={index} href={item.link}>
            <li>{item.text}</li>
            </Link>
         ))}
        </ul>
        <div className="px-20">
            <Link href={'/'}>
          <Image src={Logo} width={200} height={50} alt="logo" />
            </Link>
        </div>
        <ul className="flex gap-20 text-black">
           {list2.map((item,index)=>(
            <Link key={index} href={item.link}>
            <li>{item.text}</li>
            </Link>
         ))}
        </ul>
      </div>
    </div>
  );
}

export default Navbar;

const list1 = [
  { text: "Home", link: "/" },
  { text: "About", link: "/about" },
  { text: "Product", link: "/product" },
];
const list2 = [
  { text: "Gallery", link: "/gallery" },
  { text: "Blogs", link: "/blog" },
  { text: "Contact", link: "/contact" },
];
