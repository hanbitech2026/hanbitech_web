'use client';

// ★ 에러의 원인인 BubbleMenu를 완전히 제거했습니다.
import { useEditor, EditorContent } from '@tiptap/react';
import { StarterKit } from '@tiptap/starter-kit';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import { Youtube } from '@tiptap/extension-youtube';
import { Link } from '@tiptap/extension-link';
import { Image } from '@tiptap/extension-image';
import { TextAlign } from '@tiptap/extension-text-align';
import { TextStyle } from '@tiptap/extension-text-style';
import { Extension } from '@tiptap/core';
import { useEffect } from 'react';

// 글자 크기 확장
const FontSize = Extension.create({
  name: 'fontSize',
  addOptions() { return { types: ['textStyle'] }; },
  addGlobalAttributes() {
    return [{
      types: this.options.types,
      attributes: {
        fontSize: {
          default: null,
          parseHTML: element => element.style.fontSize?.replace(/['"]+/g, '') || null,
          renderHTML: attributes => {
            if (!attributes.fontSize) return {};
            return { style: `font-size: ${attributes.fontSize}` };
          },
        },
      },
    }];
  },
});

// 표 배경색 지원 셀
const CustomTableCell = TableCell.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      backgroundColor: {
        default: null,
        parseHTML: element => element.style.backgroundColor || null,
        renderHTML: attributes => {
          if (!attributes.backgroundColor) return {};
          return { style: `background-color: ${attributes.backgroundColor}` };
        },
      },
    };
  },
});

const CustomTableHeader = TableHeader.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      backgroundColor: {
        default: null,
        parseHTML: element => element.style.backgroundColor || null,
        renderHTML: attributes => {
          if (!attributes.backgroundColor) return {};
          return { style: `background-color: ${attributes.backgroundColor}` };
        },
      },
    };
  },
});

// 표 전체 정렬 커스텀
const CustomTable = Table.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      align: {
        default: 'left',
        parseHTML: element => element.getAttribute('data-align') || 'left',
        renderHTML: attributes => {
          // CSS에서 제어하기 위해 data-align 속성만 부여합니다.
          return { 'data-align': attributes.align };
        },
      },
    };
  },
});

interface TiptapEditorProps {
  content: string;
  onChange: (html: string) => void;
}

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) return null;

  // 표 정렬 강제 주입 함수 (버그 해결의 핵심)
  const setTableAlign = (alignment: string) => {
    const { $from } = editor.state.selection;
    for (let d = $from.depth; d > 0; d--) {
      const node = $from.node(d);
      if (node.type.name === 'table') {
        editor.view.dispatch(
          editor.state.tr.setNodeMarkup($from.before(d), null, { ...node.attrs, align: alignment })
        );
        editor.commands.focus();
        return;
      }
    }
  };

  const addYoutubeVideo = () => {
    const url = prompt('유튜브 링크를 붙여넣으세요 (예: https://youtu.be/...):');
    if (url) {
      editor.commands.setYoutubeVideo({ src: url, width: 640, height: 360 });
    }
  };

  const addImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const base64Url = event.target?.result as string;
          editor.chain().focus().setImage({ src: base64Url }).run();
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  return (
    // ★ 툴바가 스크롤을 따라다니도록 sticky, top-16 옵션을 적용했습니다.
    <div className="sticky top-16 z-40 flex flex-col gap-2 p-3 bg-white/95 backdrop-blur-sm border-b border-gray-200 rounded-t-md shadow-sm">
      {/* 윗줄: 기본 도구들 */}
      <div className="flex flex-wrap items-center gap-2">
        <select
          className="border border-gray-300 rounded px-2 py-1 text-sm bg-white cursor-pointer font-bold"
          onChange={(e) => {
            const size = e.target.value;
            if (size) editor.chain().focus().setMark('textStyle', { fontSize: size }).run();
            else editor.chain().focus().setMark('textStyle', { fontSize: null }).run();
          }}
          value={editor.getAttributes('textStyle').fontSize || ''}
        >
          <option value="">크기 (기본)</option>
          <option value="12px">12px</option>
          <option value="14px">14px</option>
          <option value="16px">16px</option>
          <option value="18px">18px</option>
          <option value="20px">20px</option>
          <option value="24px">24px</option>
          <option value="30px">30px</option>
        </select>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>

        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={`px-2 py-1 border rounded text-sm font-bold ${editor.isActive('bold') ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'}`}>B</button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={`px-2 py-1 border rounded text-sm italic ${editor.isActive('italic') ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'}`}>I</button>
        <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()} className={`px-2 py-1 border rounded text-sm line-through ${editor.isActive('strike') ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'}`}>S</button>
        
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('left').run()} className={`px-2 py-1 border rounded text-sm ${editor.isActive({ textAlign: 'left' }) ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'}`}>왼쪽</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('center').run()} className={`px-2 py-1 border rounded text-sm ${editor.isActive({ textAlign: 'center' }) ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'}`}>가운데</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('right').run()} className={`px-2 py-1 border rounded text-sm ${editor.isActive({ textAlign: 'right' }) ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'}`}>오른쪽</button>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={`px-2 py-1 border rounded text-sm ${editor.isActive('bulletList') ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'}`}>• 리스트</button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`px-2 py-1 border rounded text-sm ${editor.isActive('orderedList') ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'}`}>1. 숫자</button>
        
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        
        <button type="button" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} className="px-2 py-1 border rounded text-sm bg-white hover:bg-gray-100 border-gray-300">표 삽입</button>
        
        <div className="flex items-center gap-1 ml-1 border px-2 py-1 rounded bg-white border-gray-300">
          <span className="text-sm text-gray-600">셀 배경:</span>
          <input
            type="color"
            onInput={(e) => editor.chain().focus().setCellAttribute('backgroundColor', (e.target as HTMLInputElement).value).run()}
            className="w-5 h-5 p-0 border-0 rounded cursor-pointer"
          />
        </div>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        
        <button type="button" onClick={addImage} className="px-2 py-1 border rounded text-sm bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 font-bold">📷 이미지</button>
        <button type="button" onClick={addYoutubeVideo} className="px-2 py-1 border rounded text-sm bg-red-50 text-red-600 border-red-200 hover:bg-red-100 font-bold">▶ 유튜브</button>
      </div>

      {/* 아랫줄: 표를 클릭했을 때만 나타나는 관리 도구 (사용자 원본 코드 로직 유지) */}
      {editor.can().deleteTable() && (
        <div className="flex flex-wrap items-center gap-2 bg-blue-100 border border-blue-300 p-2 rounded-md mt-1 shadow-sm transition-all duration-300">
          <span className="text-sm font-black text-blue-900 mx-2">🗂️ 표 관리 도구</span>

          <button type="button" onClick={() => setTableAlign('left')} className={`px-3 py-1 border border-blue-300 rounded text-sm font-bold transition-colors ${editor.isActive('table', { align: 'left' }) || (!editor.isActive('table', { align: 'center' }) && !editor.isActive('table', { align: 'right' })) ? 'bg-blue-600 text-white' : 'bg-white hover:bg-blue-50 text-blue-800'}`}>표 좌측</button>
          <button type="button" onClick={() => setTableAlign('center')} className={`px-3 py-1 border border-blue-300 rounded text-sm font-bold transition-colors ${editor.isActive('table', { align: 'center' }) ? 'bg-blue-600 text-white' : 'bg-white hover:bg-blue-50 text-blue-800'}`}>표 가운데</button>
          <button type="button" onClick={() => setTableAlign('right')} className={`px-3 py-1 border border-blue-300 rounded text-sm font-bold transition-colors ${editor.isActive('table', { align: 'right' }) ? 'bg-blue-600 text-white' : 'bg-white hover:bg-blue-50 text-blue-800'}`}>표 우측</button>

          <div className="w-px h-5 bg-blue-300 mx-1"></div>

          <button type="button" onClick={() => editor.chain().focus().addColumnAfter().run()} className="px-3 py-1 bg-white border border-blue-300 rounded text-sm font-bold hover:bg-blue-50 text-blue-800">열 추가</button>
          <button type="button" onClick={() => editor.chain().focus().deleteColumn().run()} className="px-3 py-1 bg-white border border-blue-300 rounded text-sm font-bold hover:bg-red-50 text-red-600">열 삭제</button>
          
          <div className="w-px h-5 bg-blue-300 mx-1"></div>
          
          <button type="button" onClick={() => editor.chain().focus().addRowAfter().run()} className="px-3 py-1 bg-white border border-blue-300 rounded text-sm font-bold hover:bg-blue-50 text-blue-800">행 추가</button>
          <button type="button" onClick={() => editor.chain().focus().deleteRow().run()} className="px-3 py-1 bg-white border border-blue-300 rounded text-sm font-bold hover:bg-red-50 text-red-600">행 삭제</button>
          
          <div className="w-px h-5 bg-blue-300 mx-1"></div>
          
          <button type="button" onClick={() => editor.chain().focus().mergeCells().run()} disabled={!editor.can().mergeCells()} className={`px-3 py-1 rounded text-sm font-bold transition-colors ${editor.can().mergeCells() ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>병합</button>
          <button type="button" onClick={() => editor.chain().focus().splitCell().run()} disabled={!editor.can().splitCell()} className={`px-3 py-1 rounded text-sm font-bold transition-colors ${editor.can().splitCell() ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>분할</button>
          
          <div className="w-px h-5 bg-blue-300 mx-1"></div>
          <button type="button" onClick={() => editor.chain().focus().deleteTable().run()} className="px-3 py-1 bg-red-600 text-white rounded text-sm font-bold hover:bg-red-700">표 삭제</button>
        </div>
      )}
    </div>
  );
};

export default function TiptapEditor({ content, onChange }: TiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      FontSize,
      TextAlign.configure({ types: ['heading', 'paragraph', 'tableCell', 'tableHeader'] }),
      CustomTable.configure({ resizable: true }),
      TableRow,
      CustomTableHeader,
      CustomTableCell,
      Image,
      Link.configure({ openOnClick: false }),
      Youtube.configure({ inline: false }),
    ],
    content: content,
    // ★ Next.js SSR 환경에서 터지던 Hydration 에러를 막기 위한 필수 설정
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: 'tiptap focus:outline-none min-h-[400px]',
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && content && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  return (
    <div className="border border-gray-300 rounded-md shadow-sm overflow-hidden relative">
      <MenuBar editor={editor} />
      <div className="p-4 bg-white min-h-[400px] prose max-w-none overflow-x-auto">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}