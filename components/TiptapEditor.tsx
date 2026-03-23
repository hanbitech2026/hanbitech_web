'use client';

import { useRef, useMemo, useEffect } from 'react';
import JoditEditor from 'jodit-react';
import type { InsertMode } from 'jodit/types/types/types';
import 'jodit/es5/jodit.min.css';

interface TiptapEditorProps {
  content: string;
  onChange: (html: string) => void;
}

export default function TiptapEditor({ content, onChange }: TiptapEditorProps) {
  const editor = useRef<any>(null);
  // 외부에서 content prop이 초기 로드될 때(편집 페이지)만 에디터에 주입
  const initializedRef = useRef(false);

  const config = useMemo(
    () => ({
      readonly: false,
      height: 500,
      language: 'ko',

      // iframe 모드: Tailwind CSS 전역 스타일과 격리하여 에디터 내 스타일이 정확히 반영됨
      iframe: true,

      // 붙여넣기 시 스타일 유지 (Word/웹 복사 포함)
      askBeforePasteHTML: false,
      askBeforePasteFromWord: false,
      defaultActionOnPaste: 'insert_as_html' as InsertMode,
      defaultActionOnPasteFromWord: 'insert_as_html' as InsertMode,
      processPasteHTML: true,

      // 이미지 base64 삽입 및 클립보드 붙여넣기
      uploader: {
        insertImageAsBase64URI: true,
      },
      enableDragAndDropFileToEditor: true,

      // 툴바 버튼 구성
      buttons: [
        'bold', 'italic', 'underline', 'strikethrough', '|',
        'font', 'fontsize', 'brush', '|',
        'paragraph', '|',
        'left', 'center', 'right', 'justify', '|',
        'ul', 'ol', '|',
        'table', 'image', 'video', 'link', '|',
        'hr', '|',
        'undo', 'redo', '|',
        'source', 'fullsize',
      ],

      // 반응형 툴바 (중간 너비)
      buttonsMD: [
        'bold', 'italic', 'underline', '|',
        'font', 'fontsize', 'brush', '|',
        'left', 'center', 'right', '|',
        'ul', 'ol', '|',
        'table', 'image', 'video', '|',
        'undo', 'redo',
      ],

      minHeight: 400,

      // onChange 대신 events.change를 사용해 재렌더링 루프 방지
      events: {
        change: (newContent: string) => {
          onChange(newContent);
        },
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // 편집 페이지에서 Supabase 데이터가 비동기로 로드될 때 에디터에 초기값 주입
  useEffect(() => {
    if (!initializedRef.current && content && editor.current?.value !== undefined) {
      editor.current.value = content;
      initializedRef.current = true;
    }
  }, [content]);

  return (
    <JoditEditor
      ref={editor}
      value={content}
      config={config}
    />
  );
}
