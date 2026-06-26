/**
 * TLS 8주 성공 프로젝트 — 정은아님 프로그램
 *
 * 설계 기준:
 *  - 운동일: 월·수·금·토 / 나머지 3일 휴식
 *  - 본 운동 60분 + 유산소 30분
 *  - 목표: 다이어트 (체지방 감소 + 체형 유지)
 *  - 매 루틴에 심박수를 올리는 종목 1가지 포함
 *  - 웨이트와 심박수 종목의 균형 유지
 *  - 유산소 구간: 심박수 130~140bpm 유지
 *  - 쉬는 시간: 복합 동작 60~90초 / 고립 동작 45~60초
 *  - 세트 볼륨은 60분 안에 완료 가능하도록 설계
 */

export const DAYS = [
  { short: 'MON', ko: '월', tag: '하체 + 코어',    isRest: false },
  { short: 'TUE', ko: '화', tag: '휴식',             isRest: true  },
  { short: 'WED', ko: '수', tag: '상체 + 심박수',   isRest: false },
  { short: 'THU', ko: '목', tag: '휴식',             isRest: true  },
  { short: 'FRI', ko: '금', tag: '전신 서킷',        isRest: false },
  { short: 'SAT', ko: '토', tag: '하체 후면 + 코어', isRest: false },
  { short: 'SUN', ko: '일', tag: '휴식',             isRest: true  },
]

// isCardio: 심박수 올리는 종목 여부
// isAerobic: 유산소 블록 여부
export const WORKOUTS = {

  /* ────────────────────────────────────────
     월요일 — 하체 + 코어
  ──────────────────────────────────────── */
  0: {
    title: '하체 + 코어',
    subtitle: 'Lower Body & Core',
    duration: '60분',
    focus: 'Lower',
    rationale:
      '주간 첫 운동은 하체 큰 근육으로 칼로리 소비를 극대화합니다. 고블릿 스쿼트와 힙 쓰러스트로 하체 전·후면을 모두 자극하고, 점핑 스쿼트로 심박수를 한 번 끌어올린 뒤 코어로 마무리합니다.',
    list: [
      {
        id: 'goblet_squat',
        name: '고블릿 스쿼트',
        eng: 'Goblet Squat',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '12회',
        rest: '60초',
        tip: '덤벨을 가슴 앞에 들고 무릎이 발끝 방향을 따르도록 깊이 내려갑니다. 코어를 단단히 유지합니다.',
      },
      {
        id: 'hip_thrust',
        name: '힙 쓰러스트',
        eng: 'Hip Thrust',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '15회',
        rest: '60초',
        tip: '어깨뼈 날을 벤치에 걸칩니다. 엉덩이를 최대로 수축하며 올리고, 허리가 과신전되지 않도록 합니다.',
      },
      {
        id: 'reverse_lunge',
        name: '덤벨 리버스 런지',
        eng: 'Dumbbell Reverse Lunge',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '10회 / 다리',
        rest: '60초',
        tip: '뒤로 물러서며 앞 무릎이 90도가 되도록 내려갑니다. 무릎이 발끝을 넘지 않도록 합니다.',
      },
      {
        id: 'jumping_squat',
        name: '점핑 스쿼트',
        eng: 'Jump Squat',
        badge: null,
        isCardio: true,
        sets: 3,
        reps: '15회',
        rest: '90초',
        tip: '스쿼트 자세에서 최대한 높이 점프합니다. 착지 시 무릎을 살짝 굽혀 충격을 흡수합니다. 심박수가 빠르게 올라갑니다.',
      },
      {
        id: 'plank',
        name: '플랭크',
        eng: 'Plank',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '40초',
        rest: '45초',
        tip: '엉덩이가 처지거나 너무 올라가지 않도록 합니다. 복압을 강하게 유지합니다.',
      },
      {
        id: 'dead_bug',
        name: '데드 버그',
        eng: 'Dead Bug',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '10회 / 측',
        rest: '45초',
        tip: '누워서 반대쪽 팔·다리를 동시에 뻗습니다. 허리가 바닥에서 떨어지지 않도록 복압을 유지합니다.',
      },
    ],
    aerobic: {
      duration: '30분',
      options: [
        { name: '인클라인 워킹', eng: 'Incline Treadmill Walk', desc: '경사 8~12도, 속도 5.5~6.5km/h' },
        { name: '일립티컬', eng: 'Elliptical', desc: '중간 저항, 일정한 페이스 유지' },
        { name: '실내 자전거', eng: 'Stationary Bike', desc: '중간 저항, 분당 70~80rpm' },
      ],
    },
  },

  1: null,

  /* ────────────────────────────────────────
     수요일 — 상체 + 심박수
  ──────────────────────────────────────── */
  2: {
    title: '상체 + 심박수',
    subtitle: 'Upper Body & Cardio Burst',
    duration: '60분',
    focus: 'Upper',
    rationale:
      '가슴·등·어깨를 골고루 자극해 상체 라인을 만듭니다. 버피로 심박수를 끌어올려 지방 연소 효율을 높이고, 이두·삼두 마무리로 팔 라인까지 완성합니다.',
    list: [
      {
        id: 'db_chest_press',
        name: '덤벨 체스트 프레스',
        eng: 'Dumbbell Chest Press',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '12회',
        rest: '60초',
        tip: '벤치 위에 누워 덤벨을 밀어올립니다. 가슴 전체를 고루 자극합니다. 내릴 때 가슴이 스트레칭되는 구간까지 충분히 내립니다.',
      },
      {
        id: 'lat_pulldown',
        name: '랫 풀다운',
        eng: 'Lat Pulldown',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '12회',
        rest: '60초',
        tip: '넓은 그립으로 바를 쇄골 앞으로 당깁니다. 어깨를 아래로 내리는 감각을 유지합니다.',
      },
      {
        id: 'db_shoulder_press',
        name: '덤벨 숄더 프레스',
        eng: 'Dumbbell Shoulder Press',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '12회',
        rest: '60초',
        tip: '앉아서 머리 위로 덤벨을 밀어올립니다. 어깨 전체와 코어 안정성을 동시에 훈련합니다.',
      },
      {
        id: 'burpee',
        name: '버피 (저강도)',
        eng: 'Low-Impact Burpee',
        badge: null,
        isCardio: true,
        sets: 3,
        reps: '12회',
        rest: '90초',
        tip: '점프 없이 천천히 진행해도 충분히 심박수가 올라갑니다. 전신 혈류를 끌어올려 이후 고립 운동 효율을 높입니다.',
      },
      {
        id: 'lateral_raise',
        name: '덤벨 래터럴 레이즈',
        eng: 'Dumbbell Lateral Raise',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '15회',
        rest: '45초',
        tip: '팔꿈치를 살짝 굽힌 채 어깨 높이까지만 올립니다. 반동 없이 천천히 내립니다.',
      },
      {
        id: 'tricep_pushdown',
        name: '케이블 트라이셉 푸시다운',
        eng: 'Cable Tricep Pushdown',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '15회',
        rest: '45초',
        tip: '팔꿈치를 몸통 옆에 고정합니다. 손목이 꺾이지 않도록 일자를 유지합니다.',
      },
    ],
    aerobic: {
      duration: '30분',
      options: [
        { name: '인클라인 워킹', eng: 'Incline Treadmill Walk', desc: '경사 8~12도, 속도 5.5~6.5km/h' },
        { name: '일립티컬', eng: 'Elliptical', desc: '중간 저항, 일정한 페이스 유지' },
        { name: '실내 자전거', eng: 'Stationary Bike', desc: '중간 저항, 분당 70~80rpm' },
      ],
    },
  },

  3: null,

  /* ────────────────────────────────────────
     금요일 — 전신 서킷
  ──────────────────────────────────────── */
  4: {
    title: '전신 서킷',
    subtitle: 'Full Body Circuit',
    duration: '60분',
    focus: 'Circuit',
    rationale:
      '전신을 한 번에 자극하는 서킷 방식으로 주간 중반 정체기를 돌파합니다. 케틀벨 스윙과 산악 등반으로 심박수를 지속적으로 높게 유지해 지방 연소 효율을 극대화합니다.',
    list: [
      {
        id: 'kb_swing',
        name: '케틀벨 스윙',
        eng: 'Kettlebell Swing',
        badge: null,
        isCardio: false,
        sets: 4,
        reps: '15회',
        rest: '60초',
        tip: '엉덩이를 뒤로 밀어내는 힘으로 스윙합니다. 팔은 단순히 케틀벨을 따라가는 역할입니다. 등은 항상 곧게 유지합니다.',
      },
      {
        id: 'goblet_squat_c',
        name: '고블릿 스쿼트',
        eng: 'Goblet Squat',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '15회',
        rest: '60초',
        tip: '덤벨을 가슴 앞에 들고 깊이 내려갑니다. 속도를 일정하게 유지해 서킷 흐름을 이어갑니다.',
      },
      {
        id: 'db_row',
        name: '덤벨 원암 로우',
        eng: 'One-Arm Dumbbell Row',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '12회 / 팔',
        rest: '60초',
        tip: '벤치에 무릎과 손을 짚어 몸통을 안정시킵니다. 팔꿈치를 천장 방향으로 끌어올립니다.',
      },
      {
        id: 'mountain_climber',
        name: '마운틴 클라이머',
        eng: 'Mountain Climber',
        badge: null,
        isCardio: true,
        sets: 3,
        reps: '30초',
        rest: '90초',
        tip: '플랭크 자세에서 무릎을 번갈아 가슴 쪽으로 빠르게 당깁니다. 속도가 빠를수록 심박수가 높아집니다.',
      },
      {
        id: 'db_thruster',
        name: '덤벨 스러스터',
        eng: 'Dumbbell Thruster',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '10회',
        rest: '90초',
        tip: '스쿼트와 숄더 프레스를 한 번에 연결합니다. 하체와 상체, 심폐까지 모두 쓰는 고효율 동작입니다.',
      },
      {
        id: 'hollow_hold',
        name: '할로우 홀드',
        eng: 'Hollow Hold',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '30초',
        rest: '45초',
        tip: '누워서 팔·다리를 들고 허리를 바닥에 붙입니다. 복직근 전체를 강하게 수축합니다.',
      },
    ],
    aerobic: {
      duration: '30분',
      options: [
        { name: '인클라인 워킹', eng: 'Incline Treadmill Walk', desc: '경사 8~12도, 속도 5.5~6.5km/h' },
        { name: '일립티컬', eng: 'Elliptical', desc: '중간 저항, 일정한 페이스 유지' },
        { name: '실내 자전거', eng: 'Stationary Bike', desc: '중간 저항, 분당 70~80rpm' },
      ],
    },
  },

  /* ────────────────────────────────────────
     토요일 — 하체 후면 + 코어
  ──────────────────────────────────────── */
  5: {
    title: '하체 후면 + 코어',
    subtitle: 'Posterior Chain & Core',
    duration: '60분',
    focus: 'Glute',
    rationale:
      '엉덩이와 허벅지 뒤쪽을 집중 자극합니다. 스텝업으로 심박수를 올린 뒤 레그 컬과 루마니안 데드리프트로 햄스트링을 마무리합니다. 코어로 한 주를 닫습니다.',
    list: [
      {
        id: 'rdl',
        name: '덤벨 루마니안 데드리프트',
        eng: 'Dumbbell Romanian Deadlift',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '12회',
        rest: '60초',
        tip: '엉덩이를 뒤로 밀며 내려갑니다. 등은 항상 곧게 유지하고, 무릎은 살짝만 굽힙니다.',
      },
      {
        id: 'hip_thrust_b',
        name: '바벨 힙 쓰러스트',
        eng: 'Barbell Hip Thrust',
        badge: null,
        isCardio: false,
        sets: 4,
        reps: '12회',
        rest: '60초',
        tip: '어깨뼈 날을 벤치에 걸칩니다. 엉덩이를 최대로 수축하며 올리고 정점에서 1초 유지합니다.',
      },
      {
        id: 'step_up',
        name: '덤벨 박스 스텝업',
        eng: 'Dumbbell Box Step-Up',
        badge: null,
        isCardio: true,
        sets: 3,
        reps: '12회 / 다리',
        rest: '90초',
        tip: '박스 위로 올라갈 때 앞발의 힘만 씁니다. 속도를 높일수록 심박수가 빠르게 올라갑니다.',
      },
      {
        id: 'leg_curl',
        name: '레그 컬 (머신)',
        eng: 'Lying Leg Curl',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '15회',
        rest: '60초',
        tip: '발목을 구부린 상태로 당깁니다. 허벅지 뒤쪽이 완전히 수축하는 지점에서 1초 유지합니다.',
      },
      {
        id: 'side_plank',
        name: '사이드 플랭크',
        eng: 'Side Plank',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '30초 / 측',
        rest: '45초',
        tip: '몸이 일직선이 되도록 유지합니다. 골반이 내려앉지 않도록 엉덩이를 위로 밀어올립니다.',
      },
      {
        id: 'glute_bridge_march',
        name: '글루트 브릿지 마치',
        eng: 'Glute Bridge March',
        badge: null,
        isCardio: false,
        sets: 3,
        reps: '10회 / 다리',
        rest: '45초',
        tip: '브릿지 자세를 유지하면서 한쪽씩 무릎을 들어올립니다. 골반이 흔들리지 않도록 코어를 단단히 유지합니다.',
      },
    ],
    aerobic: {
      duration: '30분',
      options: [
        { name: '인클라인 워킹', eng: 'Incline Treadmill Walk', desc: '경사 8~12도, 속도 5.5~6.5km/h' },
        { name: '일립티컬', eng: 'Elliptical', desc: '중간 저항, 일정한 페이스 유지' },
        { name: '실내 자전거', eng: 'Stationary Bike', desc: '중간 저항, 분당 70~80rpm' },
      ],
    },
  },

  6: null,
}
