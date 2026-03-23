import InquiryWritePage from '@/components/InquiryWritePage';

export default function QuoteWritePage() {
  return (
    <InquiryWritePage config={{
      type: 'quote',
      navPath: '/quote',
      pageTitle: '견적 의뢰 작성',
      titleLabel: '제목 *',
      titlePlaceholder: '어떤 제품의 견적을 원하시나요?',
      contentLabel: '문의 내용 *',
      contentPlaceholder: '사용 환경, 적용 나사, 필요 수량 등을 자세히 적어주시면 더 정확한 견적이 가능합니다.',
      fileLabel: '도면 / 사진 첨부 (선택)',
      successMessage: '견적 의뢰가 성공적으로 접수되었습니다. 담당자 확인 후 연락드리겠습니다.',
      cancelLink: '/quote',
      submitText: '견적 의뢰 등록하기',
      loadingText: '등록 중...',
    }} />
  );
}
