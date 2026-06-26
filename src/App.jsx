import { useState } from 'react'
import { DAYS, WORKOUTS } from './data.js'
import s from './App.module.css'

/* ─── 유산소 블록 ─── */
function AerobicBlock({ aerobic }) {
  return (
    <div className={s.aerobicWrap}>
      {/* 헤더 */}
      <div className={s.aerobicHeader}>
        <div className={s.aerobicLeft}>
          <span className={s.aerobicEyebrow}>After Workout</span>
          <p className={s.aerobicTitle}>유산소 {aerobic.duration}</p>
        </div>
        <div className={s.aerobicHrBadge}>
          <span className={s.aerobicHrNum}>130–140</span>
          <span className={s.aerobicHrUnit}>bpm</span>
        </div>
      </div>

      {/* 심박수 안내 */}
      <div className={s.aerobicHrNote}>
        <span className={s.aerobicHrDot} />
        <p className={s.aerobicHrText}>
          운동 내내 심박수 130~140bpm을 유지합니다. 이 구간은 지방을 에너지원으로 가장 효율적으로 사용하는 심박수 범위입니다. 대화를 나눌 수 있을 정도의 강도면 적당합니다.
        </p>
      </div>

      {/* 종목 선택지 */}
      <div className={s.aerobicOptions}>
        {aerobic.options.map((opt, i) => (
          <div key={i} className={s.aerobicOption}>
            <div className={s.aerobicOptLeft}>
              <span className={s.aerobicOptNum}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className={s.aerobicOptName}>{opt.name}</p>
                <p className={s.aerobicOptEng}>{opt.eng}</p>
              </div>
            </div>
            <p className={s.aerobicOptDesc}>{opt.desc}</p>
          </div>
        ))}
      </div>

      <p className={s.aerobicNote}>세 가지 중 하나를 선택합니다 · 매 운동일마다 바꿔도 좋습니다</p>
    </div>
  )
}

/* ─── 종목 카드 ─── */
function ExCard({ ex, index }) {
  const [tipOpen, setTipOpen] = useState(false)

  return (
    <div className={[s.card, ex.isCardio ? s.cardioCard : ''].filter(Boolean).join(' ')}>
      {/* 심박수 배지 */}
      {ex.isCardio && (
        <div className={s.cardioBadgeRow}>
          <span className={s.cardioBadge}>심박수 올리기</span>
        </div>
      )}

      <div className={s.cardHead}>
        <span className={s.cardNum}>{String(index + 1).padStart(2, '0')}</span>
        <div className={s.cardTitleWrap}>
          <span className={s.cardName}>{ex.name}</span>
          <span className={s.cardEng}>{ex.eng}</span>
        </div>
      </div>

      <div className={s.specRow}>
        <div className={s.spec}>
          <span className={s.specLabel}>세트</span>
          <span className={s.specVal}>{ex.sets}세트</span>
        </div>
        <div className={s.specDiv} />
        <div className={s.spec}>
          <span className={s.specLabel}>횟수</span>
          <span className={[s.specVal, s.specValSm].join(' ')}>{ex.reps}</span>
        </div>
        <div className={s.specDiv} />
        <div className={s.spec}>
          <span className={s.specLabel}>휴식</span>
          <span className={s.specVal}>{ex.rest}</span>
        </div>
      </div>

      <button className={s.tipBtn} onClick={() => setTipOpen(v => !v)}>
        <span>자세 팁</span>
        <span className={[s.tipIcon, tipOpen ? s.tipOpen : ''].filter(Boolean).join(' ')}>▾</span>
      </button>
      {tipOpen && <p className={s.tipText}>{ex.tip}</p>}
    </div>
  )
}

/* ─── 메인 앱 ─── */
export default function App() {
  const [selected, setSelected] = useState(0)
  const workout = WORKOUTS[selected]

  return (
    <div className={s.root}>

      {/* 헤더 */}
      <header className={s.header}>
        <p className={s.eyebrow}>8-Week Diet Program</p>
        <div className={s.titleRow}>
          <h1 className={s.title}>TLS 8주<br />성공 프로젝트</h1>
          <span className={s.titleSub}>정은아님<br />프로그램</span>
        </div>
        <p className={s.headerDesc}>주 4일 · 다이어트 · 체형 개선</p>
        <div className={s.rirChip}>
          <span className={s.rirDot} />
          <span className={s.rirChipText}>매 루틴 심박수 올리는 종목 1가지 포함 · 본 운동 60분 + 유산소 30분</span>
        </div>
      </header>

      {/* 요일 탭 */}
      <nav className={s.nav}>
        {DAYS.map((d, i) => (
          <button
            key={i}
            className={[
              s.tab,
              d.isRest    ? s.tabRest   : '',
              selected === i ? s.tabActive : '',
            ].filter(Boolean).join(' ')}
            onClick={() => !d.isRest && setSelected(i)}
            disabled={d.isRest}
            aria-label={`${d.ko}요일 — ${d.tag}`}
          >
            <span className={s.tabShort}>{d.short}</span>
            <span className={s.tabKo}>{d.ko}</span>
          </button>
        ))}
      </nav>

      {/* 날짜 메타 */}
      <div className={s.dayMeta}>
        <span className={s.dayTag}>{DAYS[selected].tag}</span>
        {workout && <span className={s.dayDuration}>{workout.duration} + 유산소 30분</span>}
      </div>

      {/* 본문 */}
      <main className={s.main}>
        {workout ? (
          <>
            {/* 운동 헤더 */}
            <div className={s.wkHeader}>
              <div className={s.wkTitleRow}>
                <div>
                  <p className={s.wkSub}>{workout.subtitle}</p>
                  <h2 className={s.wkTitle}>{workout.title}</h2>
                </div>
                <span className={s.wkFocus}>{workout.focus}</span>
              </div>
              <p className={s.wkRationale}>{workout.rationale}</p>
            </div>

            {/* 종목 리스트 */}
            <div className={s.list}>
              {workout.list.map((ex, i) => (
                <ExCard key={ex.id} ex={ex} index={i} />
              ))}
            </div>

            {/* 안내 노트 */}
            <div className={s.note}>
              <p className={s.noteItem}>· 워밍업 5~10분 후 본 운동을 시작하세요</p>
              <p className={s.noteItem}>· 심박수 종목은 세트 사이 쉬는 시간을 충분히 가집니다</p>
              <p className={s.noteItem}>· 자세가 흔들리면 무게나 속도를 먼저 낮추세요</p>
            </div>

            {/* 유산소 블록 */}
            <AerobicBlock aerobic={workout.aerobic} />
          </>
        ) : (
          <div className={s.restView}>
            <div className={s.restLine} />
            <p className={s.restTitle}>오늘은 아무것도 하지 않는 것이 훈련입니다.</p>
            <p className={s.restBody}>
              근육은 운동 중이 아니라 쉬는 동안 자랍니다.<br />
              가벼운 스트레칭이나 산책 정도면 충분합니다.
            </p>
          </div>
        )}
      </main>

      <footer className={s.footer}>
        <span>TLS 8주 성공 프로젝트 · 정은아님 프로그램 · 주 4일</span>
      </footer>

    </div>
  )
}
