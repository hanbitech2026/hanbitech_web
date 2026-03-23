'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import InquiryNav from './InquiryNav';

interface InquiryWriteConfig {
  type: 'quote' | 'as';
  navPath: string;
  pageTitle: string;
  titleLabel: string;
  titlePlaceholder: string;
  contentLabel: string;
  contentPlaceholder: string;
  fileLabel: string;
  fileHint?: string;
  successMessage: string;
  cancelLink: string;
  submitText: string;
  loadingText: string;
}

export default function InquiryWritePage({ config }: { config: InquiryWriteConfig }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [content, setContent] = useState('');
  const [attachedFile, setAttachedFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let fileUrl = null;

    if (attachedFile) {
      const fileExt = attachedFile.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from('inquiries').upload(fileName, attachedFile);
      if (uploadError) {
        alert('파일 업로드에 실패했습니다.');
        setLoading(false);
        return;
      }
      const { data: publicUrlData } = supabase.storage.from('inquiries').getPublicUrl(fileName);
      fileUrl = publicUrlData.publicUrl;
    }

    const { error: dbError } = await supabase.from('inquiries').insert([{
      type: config.type,
      title,
      author_name: authorName,
      contact,
      email,
      password,
      content,
      file_url: fileUrl,
    }]);

    if (dbError) {
      alert('등록 중 오류가 발생했습니다: ' + dbError.message);
    } else {
      alert(config.successMessage);
      router.push(config.cancelLink);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20">
      <InquiryNav activePath={config.navPath} />

      <main className="max-w-3xl mx-auto px-6 pt-16">
        <h1 className="text-3xl font-black mb-6">{config.pageTitle}</h1>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">작성자명 / 회사명 *</label>
              <input className="w-full border p-3 rounded" required value={authorName} onChange={e => setAuthorName(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">연락처 *</label>
              <input className="w-full border p-3 rounded" placeholder="010-0000-0000" required value={contact} onChange={e => setContact(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">이메일 *</label>
              <input type="email" className="w-full border p-3 rounded" required value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">비밀번호 (4자리) *</label>
              <input type="password" maxLength={4} placeholder="글 확인 시 필요합니다" className="w-full border p-3 rounded tracking-widest font-bold" required value={password} onChange={e => setPassword(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">{config.titleLabel}</label>
            <input className="w-full border p-3 rounded" placeholder={config.titlePlaceholder} required value={title} onChange={e => setTitle(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">{config.contentLabel}</label>
            <textarea className="w-full border p-3 rounded h-40" placeholder={config.contentPlaceholder} required value={content} onChange={e => setContent(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">{config.fileLabel}</label>
            <input type="file" className="w-full border p-2 rounded bg-gray-50" onChange={e => setAttachedFile(e.target.files ? e.target.files[0] : null)} />
            {config.fileHint && <p className="text-xs text-gray-500 mt-1">{config.fileHint}</p>}
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <Link href={config.cancelLink} className="flex-1 text-center bg-gray-200 text-gray-800 font-bold py-4 rounded hover:bg-gray-300 transition">취소</Link>
            <button type="submit" disabled={loading} className="flex-[2] bg-blue-700 text-white font-bold py-4 rounded hover:bg-blue-800 transition disabled:bg-gray-400">
              {loading ? config.loadingText : config.submitText}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
