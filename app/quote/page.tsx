import InquiryListPage from '@/components/InquiryListPage';

export default function QuoteListPage() {
  return (
    <InquiryListPage config={{
      type: 'quote',
      navPath: '/quote',
      title: '견적 의뢰',
      description: '제품 및 시스템 도입에 대한 견적을 문의해 주시면 신속하게 답변해 드립니다.',
      writeLink: '/quote/write',
      writeLabel: '+ 견적 의뢰하기',
      emptyMessage: '등록된 견적 의뢰가 없습니다.',
      modalTitle: '견적 의뢰 상세 확인',
      answeredLabel: '답변완료',
    }} />
  );
}
