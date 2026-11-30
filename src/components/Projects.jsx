import { useRef } from 'react'
import { works } from '../data.js'

/**
 * 精选作品：真实视频墙（竖屏 9:16）。
 * 鼠标悬停自动播放，移开暂停；移动端点击播放/暂停。
 */
function WorkCard({ work }) {
  const videoRef = useRef(null)

  const play = () => {
    const v = videoRef.current
    if (v) {
      // 首次播放时才加载视频（preload="none"）
      if (!v.src) {
        v.src = `${import.meta.env.BASE_URL}${work.src}`
      }
      v.play().catch(() => {})
    }
  }
  const pause = () => {
    const v = videoRef.current
    if (v) v.pause()
  }
  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <article className="work-tile" onMouseEnter={play} onMouseLeave={pause}>
      <div className="work-tile__screen">
        <video
          ref={videoRef}
          className="work-tile__video"
          poster={`${import.meta.env.BASE_URL}videos/posters/${work.poster}.jpg`}
          muted
          loop
          playsInline
          preload="none"
          onClick={toggle}
        />
        <span className="work-tile__hint">▶ 悬停播放</span>
      </div>
      <div className="work-tile__info">
        <div className="work-tile__tags">
          {work.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <h3 className="work-tile__title">{work.title}</h3>
        <p className="work-tile__account">@{work.account}</p>
        <p className="work-tile__desc">{work.desc}</p>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="works" className="section works">
      <div className="container">
        <header className="section__head">
          <p className="section__eyebrow">SELECTED WORKS</p>
          <h2 className="section__title">
            精选 <em className="text-gradient">作品</em>
          </h2>
          <p className="section__sub">三个赛道 · 六支代表作，鼠标悬停即可播放</p>
        </header>
        <div className="works__grid">
          {works.map((w) => (
            <WorkCard work={w} key={w.id} />
          ))}
        </div>
      </div>
    </section>
  )
}
