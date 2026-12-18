const content = {
  brand: '맛집 네비게이터',
  header: {
    navLabel: '주요 메뉴',
    links: [
      { label: '살펴보는 이유', href: '#judgment' },
      { label: '분석 기준', href: '#criteria' },
      { label: '사용 방법', href: '#steps' },
      { label: '자주 묻는 질문', href: '#faq' },
      { label: '결과 예시', href: '#results' },
    ],
    action: '리뷰 살펴보기',
  },
  hero: {
    eyebrow: '리뷰를 읽는 새로운 기준',
    title: '리뷰 평점만으로\n고르기 망설여진다면',
    description:
      '리뷰 수와 문장 특징을 함께 살펴보고, 리뷰 조작 가능성이 의심되는 경우를 판단하는 데 도움을 받으세요.',
    action: '리뷰 살펴보기',
    visual: {
      label: '리뷰 신뢰 신호',
      monogram: '밥',
      place: '오늘의 맛집',
      category: '한식 · 서울',
      rating: '4.8',
      ratingCaption: '방문자 평점',
      reviewCount: '126',
      reviewCaption: '누적 리뷰',
      notice: '여러 기준을 함께 살펴보세요',
      signals: [
        { label: '리뷰 흐름', value: '꾸준해요', kind: 'positive' },
        { label: '문장 패턴', value: '더 살펴보기', kind: 'caution' },
      ],
      timelineLabel: '최근 리뷰 흐름',
      timeline: [26, 42, 34, 57, 48, 73, 62, 88],
    },
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: 'STAY IN THE LOOP',
    title: '서비스 소식을 가장 먼저 받아보세요',
    description: '이메일을 등록하고 맛집 네비게이터의 새로운 소식을 확인하세요.',
    emailLabel: '이메일 주소',
    placeholder: 'name@example.com',
    action: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '등록이 완료되었습니다.',
    duplicate: '이미 등록된 이메일입니다.',
    storageError: '이 브라우저의 등록 정보를 불러오거나 저장하지 못했습니다.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  judgment: {
    id: 'judgment',
    eyebrow: 'WHY LOOK CLOSER',
    title: '높은 평점만 보고\n가도 될까요?',
    description:
      '평점과 리뷰 수가 어울리지 않거나 리뷰 조작을 의심하는 내용이 반복된다면 추가로 확인할 수 있습니다.',
    cards: [
      {
        number: '01',
        title: '평점이 높은데 리뷰가 적은 경우',
        description:
          '카카오맵에서 리뷰 수가 매우 적은데 평점이 매우 높은 경우를 확인합니다.',
        mark: '★',
      },
      {
        number: '02',
        title: '조작 의심이 언급된 리뷰',
        description:
          '리뷰에 리뷰 조작이 의심된다는 내용이 있는지 살펴봅니다.',
        mark: '“ ”',
      },
      {
        number: '03',
        title: '짧거나 비슷한 문장의 반복 리뷰',
        description: '리뷰 문장 길이와 표현의 특징을 살펴보세요.',
        mark: 'Aa',
      },
    ],
  },
  criteria: {
    id: 'criteria',
    eyebrow: 'WHAT WE LOOK AT',
    title: '어떤 요소를 함께 살펴보나요?',
    description:
      '맛집 네비게이터는 여러 리뷰 특징을 종합해 리뷰 조작 가능성을 참고할 수 있는 판단 정보를 제공합니다.',
    cards: [
      {
        number: '01',
        title: '평점과 리뷰 수의 관계',
        description:
          '카카오맵에서, 리뷰를 남긴 사용자의 리뷰 수가 매우 적은데 평점이 매우 높은 경우를 평가 요소로 반영합니다.',
        icon: '↗',
      },
      {
        number: '02',
        title: '조작 의심 문구',
        description:
          '리뷰에 리뷰 조작이 의심된다는 내용이 존재하는 경우 의심 신호로 판단합니다.',
        icon: '“',
      },
      {
        number: '03',
        title: '개점 이후 리뷰 수',
        description:
          '개점 시점과 이후 일평균 리뷰 개수의 흐름을 평가 요소로 반영합니다.',
        icon: '⌁',
      },
      {
        number: '04',
        title: '최신 리뷰 반영도',
        description:
          '최근 리뷰에는 가중치를 두고 오래된 리뷰는 상대적으로 낮은 비중으로 살펴봅니다.',
        icon: '◷',
      },
      {
        number: '05',
        title: '문장 길이와 감정',
        description:
          '리뷰 문장의 길이와 감정 표현을 분석 요소로 반영합니다.',
        icon: 'Aa',
      },
      {
        number: '06',
        title: '불만의 원인',
        description:
          '리뷰에서 무엇에 분노했는지 분석해 불만이 집중된 내용을 확인합니다.',
        icon: '⌕',
      },
    ],
  },
  steps: {
    id: 'steps',
    eyebrow: 'HOW IT WORKS',
    title: '이렇게 리뷰를 살펴보세요',
    steps: [
      {
        number: '01',
        title: '음식점 선택',
        description: '확인하려는 음식점을 선택하세요.',
      },
      {
        number: '02',
        title: '리뷰 데이터 수집',
        description:
          '네이버지도, 카카오맵, 구글맵, 타베로그 등에서 리뷰를 가져옵니다.',
      },
      {
        number: '03',
        title: '판단 요소 확인',
        description:
          '평점과 리뷰 수, 조작 의심 문구, 리뷰 문장의 특징을 규칙 기반 분석 또는 LLM 판단으로 살펴보세요.',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: 'FAQ',
    title: '자주 묻는 질문',
    items: [
      { number: '01', question: '질문 1', answer: '수정 예정' },
      { number: '02', question: '질문 2', answer: '수정 예정' },
      { number: '03', question: '질문 3', answer: '수정 예정' },
    ],
  },
  results: {
    id: 'results',
    eyebrow: 'READ BETWEEN THE STARS',
    title: '평점 너머의 리뷰 흐름을 확인하세요',
    description:
      '다음 항목을 참고해 리뷰의 특징을 종합적으로 살펴볼 수 있습니다.',
    cards: [
      {
        number: '01',
        title: '평점과 리뷰 수',
        description:
          '리뷰를 남긴 사용자의 리뷰 수가 매우 적은데 평점이 매우 높은 경우 조작 의심 신호로 표시합니다.',
        visual: 'rating',
        visualValue: '4.8',
      },
      {
        number: '02',
        title: '조작 의심 언급',
        description:
          '리뷰에서 리뷰 조작이 의심된다는 내용이 있는지 확인합니다.',
        visual: 'quote',
      },
      {
        number: '03',
        title: '시간 흐름',
        description:
          '개점 이후 리뷰가 쌓인 시점과 최근 리뷰의 변화를 확인합니다.',
        visual: 'timeline',
        timeline: [35, 54, 43, 69, 50, 84, 63],
      },
      {
        number: '04',
        title: '문장 특징과 불만 원인',
        description:
          '리뷰 문장의 길이, 감정 표현과 반복적으로 언급되는 불만 대상을 확인합니다.',
        visual: 'words',
        visualLabels: ['맛', '응대', '가격', '분위기'],
      },
    ],
  },
  restaurantChecker: {
    id: 'restaurant-checker',
    eyebrow: 'TRY THE PROTOTYPE',
    title: '네이버지도 링크로 예시 결과를 확인해보세요',
    description:
      '음식점 링크를 입력하고 예시 점수와 판단 코멘트를 확인할 수 있습니다.',
    inputLabel: '네이버지도 음식점 링크',
    placeholder: 'https://map.naver.com/p/entry/place/...',
    action: '예시 결과 보기',
    error: '올바른 네이버지도 링크를 입력해 주세요.',
    resultEyebrow: 'PROTOTYPE RESULT',
    resultTitle: '리뷰 판단 예시',
    mapLabel: '음식점 위치 지도',
    mapPlaceholder: '지도 API 연동 후 위치가 표시됩니다.',
    overallScore: 76,
    scoreUnit: '/ 100',
    notice: '프로토타입 예시 결과이며, 입력한 링크의 리뷰를 실제로 수집하거나 분석하지 않습니다.',
    criteria: [
      {
        number: '01',
        title: '평점과 리뷰 수의 관계',
        score: 82,
        comment: '평점과 리뷰 수의 균형을 함께 살펴볼 수 있어요.',
      },
      {
        number: '02',
        title: '조작 의심 문구',
        score: 61,
        comment: '의심 표현이 반복되는지 추가 확인이 필요해요.',
      },
      {
        number: '03',
        title: '개점 이후 리뷰 수',
        score: 74,
        comment: '개점 시점 이후 리뷰 증가 흐름을 확인해요.',
      },
      {
        number: '04',
        title: '최신 리뷰 반영도',
        score: 85,
        comment: '최근 리뷰와 이전 리뷰의 변화를 비교해요.',
      },
      {
        number: '05',
        title: '문장 길이와 감정',
        score: 72,
        comment: '짧거나 비슷한 문장과 감정 표현을 살펴봐요.',
      },
      {
        number: '06',
        title: '불만의 원인',
        score: 68,
        comment: '불만이 특정 항목에 집중되는지 확인해요.',
      },
    ],
  },
  finalCta: {
    id: 'start',
    title: '다음 음식점은 리뷰를 더 확인하고 선택할 수 있습니다.',
    description: '평점과 리뷰 수, 리뷰 문장을 함께 살펴보고 판단해보세요.',
    action: '음식점 확인하기',
    href: '#restaurant-checker',
  },
  footer: {
    note: '리뷰를 더 꼼꼼히 읽는 작은 습관',
    copyright: '© 맛집 네비게이터',
  },
}

export default content
