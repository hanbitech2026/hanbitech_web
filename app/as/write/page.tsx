import InquiryWritePage from '@/components/InquiryWritePage';

export default function AsWritePage() {
  return (
    <InquiryWritePage config={{
      type: 'as',
      navPath: '/as',
      pageTitle: 'A/S 접수 작성',
      titleLabel: '제목 (고장 제품명) *',
      titlePlaceholder: '어떤 제품의 A/S를 원하시나요?',
      contentLabel: '고장 증상 및 요청 내용 *',
      contentPlaceholder: '구매 일자, 모델명, 자세한 고장 증상을 적어주시면 더 신속한 처리가 가능합니다.',
      fileLabel: '사진 / 영상 첨부 (선택)',
      fileHint: '고장 부위의 사진이나 증상 영상을 첨부해 주시면 파악에 도움이 됩니다.',
      successMessage: 'A/S 의뢰가 성공적으로 접수되었습니다. 담당자 확인 후 신속히 연락드리겠습니다.',
      cancelLink: '/as',
      submitText: 'A/S 접수하기',
      loadingText: '접수 중...',
    }} />
  );
}
