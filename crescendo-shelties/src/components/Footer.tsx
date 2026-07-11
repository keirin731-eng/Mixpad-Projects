import { siteContent } from "@/content/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-900 py-10 text-center text-slate-300">
      <p className="font-serif-en text-sm tracking-[0.3em]">
        {siteContent.brand.toUpperCase()}
      </p>
      <p className="mt-2 text-xs tracking-wider text-slate-500">
        &copy; {year} {siteContent.footer.copyrightHolder}. All Rights Reserved.
      </p>
    </footer>
  );
}
