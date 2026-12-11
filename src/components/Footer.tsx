import { Logo } from "./Navbar";

const groups = {
  Product: ["Technologies", "Stack Builder", "Categories"],
  Company: ["About Us", "Careers", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};
const socials = [
  ["GitHub", "https://github.com/naimul-24"],
  ["Twitter", "https://twitter.com"],
  ["LinkedIn", "https://linkedin.com"],
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div id="about" className="sm:col-span-3 lg:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-slate-600">Discover technologies and plan the stack for your next project.</p>
          <div className="mt-4 flex gap-4 text-sm font-semibold">
            {socials.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" className="hover:text-pink-600">{name}</a>
            ))}
          </div>
        </div>
        {Object.entries(groups).map(([title, items]) => (
          <div key={title}>
            <h4 className="font-bold">{title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {items.map((item) => <li key={item}><a href="#home" className="hover:text-pink-600">{item}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 border-t border-slate-200 px-4 py-5 text-sm text-slate-500">
        <p>© 2026 Dev Stack. All rights reserved.</p>
        <div className="flex gap-4"><a href="#home">Privacy</a><a href="#home">Terms</a></div>
      </div>
    </footer>
  );
}