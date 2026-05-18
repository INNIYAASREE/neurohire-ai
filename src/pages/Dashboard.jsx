import { useNavigate } from 'react-router-dom'
import { Play, Clock, TrendingUp, Award, ChevronRight, Flame } from 'lucide-react'
import { INTERVIEW_TYPES, PAST_SESSIONS } from '../data/mockData'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import styles from './Dashboard.module.css'

const radarData = [
  { subject: 'Clarity', score: 82 },
  { subject: 'Structure', score: 74 },
  { subject: 'Relevance', score: 88 },
  { subject: 'Confidence', score: 70 },
  { subject: 'Depth', score: 79 },
]

const TYPE_COLORS = {
  behavioral: '#00D4FF',
  technical: '#00FF88',
  hr: '#FFB800',
  leadership: '#FF6B9D',
}

export default function Dashboard() {
  const navigate = useNavigate()
  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Welcome back 👋</h1>
          <p className={styles.subtitle}>You're on a <span style={{ color: 'var(--amber)' }}>5-day streak</span>. Keep it up!</p>
        </div>
        <div className={styles.streak}>
          <Flame size={18} style={{ color: 'var(--amber)' }} />
          <span>5</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>day streak</span>
        </div>
      </div>

      {/* Stats row */}
      <div className={styles.statsRow}>
        {[
          { label: 'Sessions Done', value: '18', icon: <Play size={16} />, color: 'var(--accent)' },
          { label: 'Avg. Score', value: '81', icon: <TrendingUp size={16} />, color: 'var(--green)' },
          { label: 'Total Time', value: '6.2h', icon: <Clock size={16} />, color: 'var(--amber)' },
          { label: 'Best Score', value: '94', icon: <Award size={16} />, color: '#FF6B9D' },
        ].map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statIcon} style={{ color: s.color, background: `${s.color}15`, borderColor: `${s.color}25` }}>
              {s.icon}
            </div>
            <div>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        {/* Start Interview */}
        <div className={styles.col}>
          <h2 className={styles.sectionTitle}>Start New Interview</h2>
          <div className={styles.interviewList}>
            {INTERVIEW_TYPES.map(t => (
              <div key={t.id} className={styles.interviewCard} onClick={() => navigate(`/interview/${t.id}`)}>
                <div className={styles.interviewIcon} style={{ background: `${t.color}12`, border: `1px solid ${t.color}25` }}>
                  <span style={{ fontSize: 20 }}>{t.icon}</span>
                </div>
                <div className={styles.interviewInfo}>
                  <div className={styles.interviewLabel} style={{ color: t.color }}>{t.label}</div>
                  <div className={styles.interviewDesc}>{t.description}</div>
                  <div className={styles.interviewMeta}>
                    <span>{t.questionCount} questions</span>
                    <span>·</span>
                    <span>{t.avgDuration}</span>
                  </div>
                </div>
                <ChevronRight size={16} style={{ color: 'var(--text-muted)', marginLeft: 'auto', flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className={styles.col}>
          {/* Radar chart */}
          <h2 className={styles.sectionTitle}>Skill Overview</h2>
          <div className={styles.radarCard}>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(30,45,69,0.8)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-dim)', fontSize: 12, fontFamily: 'var(--font-mono)' }} />
                <Radar name="Score" dataKey="score" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.12} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Past sessions */}
          <h2 className={styles.sectionTitle} style={{ marginTop: 28 }}>Recent Sessions</h2>
          <div className={styles.sessionList}>
            {PAST_SESSIONS.map(s => (
              <div key={s.id} className={styles.sessionCard} onClick={() => navigate(`/results/${s.id}`)}>
                <div className={styles.sessionLeft}>
                  <div className={styles.sessionType} style={{ color: TYPE_COLORS[s.type] }}>{s.type}</div>
                  <div className={styles.sessionMeta}>{s.date} · {s.duration} · {s.questionsAnswered}Q</div>
                </div>
                <div className={styles.sessionScore}>
                  <span className={styles.sessionScoreVal}>{s.overallScore}</span>
                  <span className={styles.sessionImprove} style={{ color: 'var(--green)' }}>{s.improvement}</span>
                </div>
                <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
