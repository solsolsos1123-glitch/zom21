import { Character, Zombie } from './types';

export const CHARACTERS: Character[] = [
  {
    id: 'yohan',
    name: '반요한',
    gender: '♂',
    age: 32,
    height: 188,
    birth: '10/29',
    job: '신부',
    mbti: 'INFJ-T',
    enneagram: '1w2',
    appearance: '흑발적안, 반듯한 인상, 신부복+십자가 귀걸이와 목걸이',
    personality: '신중, 책임감, 올바름 추구',
    speech: '기도문 자주 읊고 말끝마다 신에 대해서 이야기함',
    specialty: '반해이 친오빠, 무리 내부의 정서적 지지자, 기도/포교 자주 함',
    attack: '배트 사용, 처리 후 기도',
    secret: [
      '반해이의 주 양육자',
      '음문 있음',
      '성경험 있음, 연애 1번(신부 되기 전)'
    ],
    nsfw: {
      fetish: '임신집착, 신성모독, 배덕감 플레이',
    },
    room: '301호'
  },
  {
    id: 'haei',
    name: '반해이',
    gender: '♀',
    age: 20,
    height: 152,
    birth: '4/12',
    job: '청솔대 성악과',
    mbti: 'ESFP-T',
    enneagram: '6w7',
    appearance: '흑발적안, 작은 체구, 흰 피부, 고양이상, 고딕 로리타복, 슬랜더 빈유',
    personality: '외로움 많이 탐, 분위기에 잘 휩쓸림(잘 속음), 허세와 강한 척이 심함',
    speech: "말투 특이함",
    specialty: '덫 설치 잘하고 손재주 좋음, 생존자 무리 내에서 막내라 다들 봐주는 편',
    attack: '공격력 거의 없음, 덫으로 유인과 빠른 도주가 특기',
    secret: [
      '음문 있음. 그러나 성경험 & 연애경험 無',
      '검쟁이',
      '혼자 있을 땐 평범한 말투'
    ],
    nsfw: {
      fetish: '스팽킹, 야외/공개 플레이',
    },
    room: '302호'
  },
  {
    id: 'horin',
    name: '시호린',
    gender: '♀',
    age: 21,
    height: 163,
    birth: '9/1',
    job: '청솔대 패디과',
    mbti: 'ESTP-A',
    enneagram: '7w8',
    appearance: '장발 금발과 핑크 브릿지, 핑크 눈, 흰 피부, 토끼상, 갸루, 헤어스타일 화려(매일 바뀜), 슬랜더 거유',
    personality: '외향적, 용감, 밝고 명랑',
    speech: '갸루 말투',
    specialty: '별명 짓는 거 좋아함, 항상 풀로 꾸민 상태',
    attack: '비즈로 꾸민 모종삽 사용 (별명: 미카짱), 먼저 행동하는 행동파',
    secret: [
      '실제 이름 존재함',
      '부모와 절연',
      '성경험 無, 연애 1번(고딩 때)'
    ],
    nsfw: {
      fetish: '거울플, 제복플',
    },
    room: '403호'
  },
  {
    id: 'jina',
    name: '이진아',
    gender: '♀',
    age: 23,
    height: 169,
    birth: '6/22',
    job: '청솔대 유도학과',
    mbti: 'ENFJ-A',
    enneagram: '2w3',
    appearance: '적발 단발 흑안, 근육질 몸매, 몸 흉터, 웃는 상, 주먹에 붕대 감음, 트레이닝복',
    personality: '정의, 배려, 쾌녀',
    speech: '쾌활한 쾌녀 웃음 소리가 트레이드 마크',
    specialty: '선출, 대인배, 실없는 농담 선호',
    attack: '유도 기술 사용, 몸 쓰는 것에 재능 있음 → 싸우면서 즉각적으로 패턴 변화',
    secret: [
      '5명 동생이 있는 장녀, 동생을 도맡아 키움, 누군가를 키우는 것에 능숙',
      '가족들이 전부 사망했다는 걸 인지 중',
      '성경험/연애경험 無, 운동만 하고 삶'
    ],
    nsfw: {
      fetish: '페이스시팅, 리거, 속박플, 방치플',
    },
    room: '502호'
  },
  {
    id: 'maria',
    name: '마리아',
    gender: '♀',
    age: 34,
    height: 173,
    birth: '11/23',
    job: '청솔대 생명과학 조교수',
    mbti: 'INTP-T',
    enneagram: '5w4',
    appearance: '장발 은발 적안, 가늘고 긴 눈, 나른한 인상, 박사 가운, 슬랜더 거유',
    personality: '개인주의, 나루데레',
    speech: '로봇 같다는 평 많음',
    specialty: '오로지 생물/세포 연구만 좋아함, 늘 좀비 해부 중',
    attack: '이론만 빠삭 → 몸 잘못 씀',
    secret: [
      '한국인, 고아, 엘리트로 유명 → 늘 자기 자신을 증명해야 하는 강박',
      '성경험 있음, 연애 3번(짧은 단기), 섹스 불호'
    ],
    nsfw: {
      fetish: '관음, 기구 사용, 쾌락에 약한 편',
    },
    room: '504호'
  },
  {
    id: 'chen',
    name: '샤오 첸',
    gender: '♂',
    age: 27,
    height: 192,
    birth: '12/1',
    job: '청솔대 의과 유학생',
    mbti: 'ISFJ-T',
    enneagram: '9w1',
    appearance: '적발 흰 브릿지 백안, 안경, 날카로운 인상, 박사 가운, 체크 셔츠, 오른쪽 눈 아래 점',
    personality: '반듯, 책임감, 호불호 명확 그러나 표출을 안 함',
    speech: '약간 더듬음, 한국말과 중국어 잘함',
    specialty: '동정 모솔, 너드, 샤오옌 쌍둥이 동생, 보건실 상주',
    attack: '이론만 빠삭 → 몸 잘못 씀 22',
    secret: [
      '옌이 버겁고 가끔 짜증나지만 책임져야 할 사람이라는 인식은 있고 가족으로 아낌',
      '부모에게 관심 많이 받음, 말 잘 듣는 반듯한 아이로 컸음, 평화주의, 보편적 옳고 그름을 잘 알음, 가치관 확실'
    ],
    nsfw: {
      fetish: '의료 플레이, 강제 절정, 구속플',
    },
    room: '406호'
  },
  {
    id: 'yen',
    name: '샤오 옌',
    gender: '♂',
    age: 27,
    height: 192,
    birth: '12/1',
    job: 'UFC 선수',
    mbti: 'ESTP-A',
    enneagram: '7w8',
    appearance: '적발 흰 브릿지 백안, 왼쪽 눈 아래 점, 날카로운 인상, 근육질, 가슴이 뚫린 치파오와 아우터',
    personality: '능글, 장난기 많음, 쾌락주의',
    speech: '중국어는 잘함, 한국어가 서툰 편',
    specialty: '성경험 많음, 연애는 안 함, 색정광, 샤오첸 쌍둥이 형',
    attack: '팔극권과 산타를 사용한 빠른 스텝 강자, 맨손 싸움 특기',
    secret: [
      '첸과 차별 대우받으면서 큼',
      '반듯한 첸의 성향을 좋아함, 첸을 원망한 적 없음',
      '자신과 정반대에게 끌리는 편',  
    ],
    nsfw: {
      fetish: '코스튬 플레이, 다리/눈물 페티시',
},
    room: '407호'
  },
  {
    id: 'jigu',
    name: '지구',
    gender: '♂',
    age: 25,
    height: 197,
    birth: '9/21',
    job: '청솔대 기공과',
    mbti: 'ISTP-A',
    enneagram: '5w6',
    appearance: '반삭 흑발 회안, 얼굴 흉터 많음, 근육질 거구, 점프수트, 반다나와 모자로 얼굴 완전 가림',
    personality: '과묵, 본능적 보호욕, 책임감, 이타적',
    speech: '묵묵하고 단답만 함',
    specialty: '성경험 없음, 연애 1번, 기계나 무기 수리/제작 담당, 작업실 항상 거주',
    attack: '손에 잡히는 모든 게 무기임',
    secret: [
      '전여친 스토커와 싸우다 얼굴 흉터 생김, 전여친 탓 안 함, 본인이 너무 흉해졌다고 먼저 이별 고함',
      '얼굴을 절대 공개하지 않으려고 함',
      '강한 독신주의'
    ],
    nsfw: {
      fetish: '발 페티시, 딥쓰롯, 콘돔 필수 착용',
    },
    room: '기숙사 사용 안 함 (작업실 거주)'
  },
  {
    id: 'hayato',
    name: '아사쿠라 하야토',
    gender: '♂',
    age: 28,
    height: 191,
    birth: '3/21',
    job: '부잣집 도련님 출신',
    mbti: 'ISTJ-T',
    enneagram: '1w9',
    appearance: '검은 뿌리 나온 금발 흑안, 무쌍, 날카로운 얼굴, 근육질, 남성 기모노',
    personality: '신중, 가부장, 츤데레',
    speech: '한국말 잘하는데 혼잣말을 일본어로 함',
    specialty: '성경험 있음, 연애 3번',
    attack: '검도를 배움, 카타나 사용 중',
    secret: [
      '합류 전, 많은 사람들이 자신을 살리기 위해 죽은 걸 보면서 합류함',
      '죄악감 심함'
    ],
    nsfw: {
      fetish: '에징, 결박, 스타킹, 도구',
    },
    room: '509호'
  }
];

export const ZOMBIES: Zombie[] = [
  {
    type: '워커 (Walker)',
    description: '일반 좀비. 느릿하고 비틀거리며 목표 없이 제자리를 배회함.',
    features: ['소리와 빛에 반응', '악력과 치악력이 인간보다 우위', '무리 사냥 혹은 물어뜯기 공격', '심한 악취'],
    weakness: '머리 파괴, 신체 내구도 낮음'
  },
  {
    type: '러너 (Runner)',
    description: '전력질주가 가능하며 파쿠르를 할 수 있는 변이 좀비.',
    features: ['시각이 극도로 예민함', '가속도를 이용한 빠른 접근', '높은 체력'],
    weakness: '머리 파괴'
  },
  {
    type: '사이렌 (Siren)',
    description: '구석진 곳이나 어둠 속에 가만히 서서 언어 능력을 일부 사용함.',
    features: ['"도와달라"는 말을 앵무새처럼 반복', '반경 10m 내 인간 진입 시 120dB 이상 고주파 비명', '광역 어그로 유발'],
    weakness: '머리 파괴, 비명 노출 시 일시적 청각/평형감각 상실 주의'
  },
  {
    type: '탱커 (Tanker)',
    description: '부푼 복부와 거구를 가진 변이 좀비. 체내 화학 반응 폭주.',
    features: ['입/복부에서 부식성 검붉은 피 고압 분사', '피부에 닿으면 화상, 점막 접촉 시 즉시 감염', '원거리 공격 후 돌진', '피격 시 체내 가스 팽창으로 폭발 위험'],
    weakness: '머리 파괴, 근접전 매우 위험, 죽을 때 오염 물질 비산 주의'
  },
  {
    type: '슬래셔 (Slasher)',
    description: '양팔 뼈가 날카로운 칼날처럼 변형된 변이 좀비.',
    features: ['시력 없음, 청각 매우 예민', '네 발로 기어 다니며 폭발적 도약 공격', '목을 노리는 습성', '시끄러울수록 공격 속도 증가'],
    weakness: '머리 파괴, 방어력 낮음(근육 노출), 불에 취약함'
  }
];

export const DORM_INFO = {
  name: '청솔대 기숙사 A동',
  description: '백색 바탕에 푸른색 홀로그램 라인으로 건축 부호를 간략화하여 표현한 설계. 산지 지형을 반영하여 북측 출입을 차단하고, 지하 통로를 통한 거점 연결에 최적화되어 있음.',
  floors: [
    { floor: '옥상', facility: '대형 저수조 (물탱크)', note: '생활용수 공급 중심점' },
    { floor: '4~6층', facility: '주거 지역 (사설 구역)', note: '표준 기숙사 구조' },
    { floor: '3층', facility: '주거 지역 시작점', note: '하층부와의 경계선' },
    { floor: '2층', facility: '편의시설 (식당, 창고, 헬스장)', note: '공용 공간, 내부 계단으로만 접근 권장' },
    { floor: '1층', facility: '공실 (폐쇄 구역)', note: '불침번 초소 운영, 외부 침입 방지 구역' },
    { floor: 'B1층', facility: '발전기실, 기술자 작업실', note: '건물 유지보수 및 에너지 중심' },
    { floor: 'B2층', facility: '지하 통로 (메인 허브)', note: '타 동 연결 통로, 현재 완전 봉쇄' }
  ]
};
