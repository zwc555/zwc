import { experience, profile } from '../data.js'

/**
 * 工作经历 & 教育背景：竖向时间线
 */
export default function Experience() {
  return (
    <section id="experience" className="section exp">
      <div className="container">
        <header className="section__head">
          <p className="section__eyebrow">EXPERIENCE</p>
          <h2 className="section__title">
            工作 <em className="text-gradient">经历</em>
          </h2>
          <p className="section__sub">三段编导经历 · 三种内容赛道 · 从 0 到 1 起号经验</p>
        </header>

        <div className="exp__timeline">
          {experience.map((job) => (
            <article className="exp-item" key={job.company}>
              <div className="exp-item__dot" />
              <div className="exp-item__card">
                <div className="exp-item__head">
                  <div>
                    <h3 className="exp-item__company">{job.company}</h3>
                    <p className="exp-item__account">{job.account}</p>
                  </div>
                  <div className="exp-item__meta">
                    <span className="exp-item__period">{job.period}</span>
                    <span className="exp-item__role">{job.role}</span>
                  </div>
                </div>
                <ul className="exp-item__points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="exp-item__result">
                  <b>成绩：</b>
                  {job.result}
                </p>
              </div>
            </article>
          ))}

          {/* 教育经历 */}
          <article className="exp-item">
            <div className="exp-item__dot exp-item__dot--edu" />
            <div className="exp-item__card exp-item__card--edu">
              <div className="exp-item__head">
                <div>
                  <h3 className="exp-item__company">{profile.education.split(' · ')[1]}</h3>
                  <p className="exp-item__account">本科</p>
                </div>
                <div className="exp-item__meta">
                  <span className="exp-item__period">2021.09 - 2025.06</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
