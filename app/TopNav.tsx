'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function TopNav() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  // 상단 이미지/투명도 동작을 "첫 화면"과 스크롤 상태로만 단순 분기
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navClassName = useMemo(() => {
    // 기본은 약 50% 반투명 + 블러(은은하게)
    // 홈이면서 최상단이면 배경 이미지 오버레이(좌측 영역)만 살짝 더 보이게
    return [
      'sticky top-0 z-50 shadow-sm border-b transition-colors duration-300',
      'bg-white/50 backdrop-blur border-gray-200/60',
    ].join(' ');
  }, []);

  return (
    <nav className={navClassName}>
      {/* 좌측 영역에만 배너 이미지를 은은하게 깔아, 오른쪽 메뉴(링크) 영역은 피함 */}
      {isHome && !scrolled && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* 이미지 */}
          <img
            src="/main-banner.jpg"
            alt=""
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-[55%] object-cover opacity-20"
          />
          {/* 좌측에만 화사하게 만드는 그라데이션(글자 가독성 확보) */}
          <div className="absolute left-0 top-0 bottom-0 w-[55%] bg-gradient-to-r from-white/70 via-white/25 to-transparent" />
        </div>
      )}

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-8 h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-4xl font-black text-blue-700 tracking-tighter leading-none whitespace-nowrap">
          {/* 툴바용(산업용) 심볼 아이콘 */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M12 2.75L13.7 6.7L17.95 7.15L14.9 10.05L15.7 14.3L12 12.25L8.3 14.3L9.1 10.05L6.05 7.15L10.3 6.7L12 2.75Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M4.5 20.5C7.2 17.8 9.6 16.8 12 16.8C14.4 16.8 16.8 17.8 19.5 20.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          HANBI
        </Link>

        <div className="hidden md:flex space-x-10 font-bold text-gray-700 relative z-10">
          <Link href="/about" className="hover:text-blue-600 transition">
            회사 소개
          </Link>
          <Link href="/quote" className="hover:text-blue-600 transition">
            견적의뢰
          </Link>
          <Link href="/materials" className="hover:text-blue-600 transition">
            자료실
          </Link>
          <Link href="/as" className="hover:text-blue-600 transition">
            A/S의뢰
          </Link>
          <Link
            href="/admin"
            className="text-gray-400 hover:text-gray-900 transition text-sm flex items-center"
          >
            ⚙️ 관리자
          </Link>
        </div>
      </div>
    </nav>
  );
}

