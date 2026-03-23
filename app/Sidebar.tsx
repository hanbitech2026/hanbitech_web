'use client';
import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { useParams, usePathname, useRouter } from 'next/navigation';

type CategoryRow = {
  id: number;
  name: string;
  level: number;
  parent_id: number | null;
};

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const isCategoryPage = pathname?.startsWith('/category/');
  const routeId = isCategoryPage ? Number(params?.id) : null;

  // 기존 아래 리스트(레벨1)용
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  // 드롭다운(중분류)용
  const [level2Categories, setLevel2Categories] = useState<CategoryRow[]>([]);

  const [selectedLevel1, setSelectedLevel1] = useState<number | null>(null);
  const [selectedLevel2, setSelectedLevel2] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);

  const level2Options = useMemo(() => {
    if (selectedLevel1 == null) return [];
    return level2Categories.filter((c) => Number(c.parent_id) === selectedLevel1);
  }, [level2Categories, selectedLevel1]);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);

      const { data } = await supabase
        .from('categories')
        .select('*')
        .in('level', [1, 2])
        .order('id');

      const rows = (data ?? []) as CategoryRow[];
      const level1 = rows.filter((c) => c.level === 1);
      const level2 = rows.filter((c) => c.level === 2);

      setCategories(level1);
      setLevel2Categories(level2);

      // 현재 라우트가 /category/[id]인 경우 해당 카테고리를 선택값으로 세팅
      if (routeId != null && Number.isFinite(routeId)) {
        const routeCat = rows.find((c) => c.id === routeId) ?? null;
        if (routeCat) {
          if (routeCat.level === 1) {
            setSelectedLevel1(routeCat.id);
            setSelectedLevel2(null);
          } else {
            setSelectedLevel1(routeCat.parent_id != null ? routeCat.parent_id : null);
            setSelectedLevel2(routeCat.id);
          }
        }
      }

      // 기본값(선택값이 아직 정해지지 않은 경우) 세팅
      setSelectedLevel1((prev) => prev ?? level1[0]?.id ?? null);
      setSelectedLevel2(null);

      setLoading(false);
    };
    fetchCategories();
  }, [routeId]);

  const handleLevel1Change = (value: string) => {
    const nextId = Number(value);
    if (!Number.isFinite(nextId)) return;

    setSelectedLevel1(nextId);
    setSelectedLevel2(null);
    router.push(`/category/${nextId}`);
  };

  const handleLevel2Change = (value: string) => {
    const nextId = Number(value);
    if (!Number.isFinite(nextId)) return;

    setSelectedLevel2(nextId);
    router.push(`/category/${nextId}`);
  };

  return (
    <aside className="w-full md:w-64 lg:w-72 xl:w-80 flex-shrink-0">
      {/* 상단 큰 이미지(제품 카테고리) */}
      <div className="relative overflow-hidden rounded-2xl border border-gray-300 shadow-sm mb-4 h-14 sm:h-16 bg-gradient-to-r from-blue-950/85 via-blue-900/55 to-blue-800/25">
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/5 to-transparent" />
        <div className="relative z-10 h-full flex items-center justify-center px-4 text-center">
          <div className="text-sm sm:text-base font-black text-white/95 leading-tight">
            제품 카테고리
          </div>
        </div>
      </div>

      <div className="bg-white border border-blue-100 rounded-2xl shadow-sm p-4">
        <div className="text-xs font-black text-blue-800 tracking-wide mb-3">빠른 카테고리 선택</div>

        {loading ? (
          <div className="text-sm font-bold text-gray-500">카테고리를 불러오는 중...</div>
        ) : (
          <div className="space-y-3">
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-gray-600">상위 카테고리</div>
              <select
                value={selectedLevel1 ?? ''}
                onChange={(e) => handleLevel1Change(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30"
              >
                {categories.length === 0 ? (
                  <option value="" disabled>
                    선택 불가
                  </option>
                ) : (
                  categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-[11px] font-bold text-gray-600">중분류</div>
                {level2Options.length > 0 && (
                  <div className="text-[11px] font-bold text-blue-700/90">{level2Options.length}개</div>
                )}
              </div>
              <select
                value={selectedLevel2 ?? ''}
                onChange={(e) => handleLevel2Change(e.target.value)}
                disabled={level2Options.length === 0}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {level2Options.length === 0 ? (
                  <option value="" disabled>
                    선택 가능한 중분류가 없습니다
                  </option>
                ) : (
                  <>
                    <option value="" disabled>
                      중분류 선택
                    </option>
                    {level2Options.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </>
                )}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* 실제 카테고리(기존 아래 ul) - 헤더는 제거하고 리스트 자체를 강조 */}
      <div className="mt-4 bg-white border border-gray-300 rounded-2xl shadow-sm overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {categories.map((cat) => {
            const isActive = selectedLevel1 != null && cat.id === selectedLevel1;
            return (
              <li
                key={cat.id}
                className={`transition-colors ${
                  isActive ? 'bg-blue-50/20' : 'bg-transparent'
                } hover:bg-blue-50/75`}
              >
                <Link
                  href={`/category/${cat.id}`}
                  className={`block p-4 text-sm font-semibold break-keep leading-relaxed ${
                    isActive ? 'text-blue-900/90' : 'text-gray-800'
                  }`}
                >
                  {cat.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}