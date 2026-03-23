import Link from 'next/link';

const navItems = [
  { href: '/about', label: '회사 소개' },
  { href: '/quote', label: '견적의뢰' },
  { href: '/materials', label: '자료실' },
  { href: '/as', label: 'A/S의뢰' },
];

export default function InquiryNav({ activePath }: { activePath: string }) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-3xl font-black text-blue-700 tracking-tighter">HANBI</Link>
        <div className="hidden md:flex space-x-10 font-bold text-gray-700">
          {navItems.map(({ href, label }) => (
            <Link key={href} href={href} className={activePath === href ? 'text-blue-600 transition' : 'hover:text-blue-600 transition'}>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
