import { NextResponse } from "next/server";

const headerData = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Core Values", href: "/#core-values" },
  {
    label: "Project Gallery",
    href: "#",
    submenu: [
      { label: "Featured Projects", href: "/#projects" },
      { label: "All Projects", href: "/properties/properties-list" },
    ],
  },
  { label: "Our Mission", href: "/#mission" },
  { label: "Contact Us", href: "/contact" },
];

export const GET = async () => {
  return NextResponse.json({
    headerData
  });
};

