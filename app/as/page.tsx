import InquiryListPage from '@/components/InquiryListPage';

export default function AsListPage() {
  return (
    <InquiryListPage config={{
      type: 'as',
      navPath: '/as',
      title: 'A/S 의뢰',
      description: '제품 고장 및 유지보수에 대한 A/S를 접수해 주시면 신속하게 처리해 드립니다.',
      writeLink: '/as/write',
      writeLabel: '+ A/S 접수하기',
      emptyMessage: '접수된 A/S 의뢰가 없습니다.',
      modalTitle: 'A/S 접수 상세 확인',
      answeredLabel: '처리완료',
    }} />
  );
}
