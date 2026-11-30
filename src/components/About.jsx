import { profile } from '../data.js'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__card">
          {/* 左侧：人物区 */}
          <div className="about__person">
            <div className="about__avatar-wrap">
              <div className="about__avatar-ring" />
              <div className="about__avatar">
                {/* 简历证件照 */}
                <img
                  src={`${import.meta.env.BASE_URL}images/resume-photo.webp`}
                  alt={`${profile.name} 证件照`}
                />
              </div>
            </div>
            <h3 className="about__name">{profile.name}</h3>
            <p className="about__role text-gradient">{profile.role}</p>
            <ul className="about__contacts">
              <li>
                <span className="about__contact-label">电话</span>
                <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              </li>
              <li>
                <span className="about__contact-label">邮箱</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span className="about__contact-label">坐标</span>
                <span>{profile.location}</span>
              </li>
              <li>
                <span className="about__contact-label">求职意向</span>
                <span>{profile.jobIntent}</span>
              </li>
              <li>
                <span className="about__contact-label">教育</span>
                <span>{profile.education}</span>
              </li>
            </ul>
          </div>

          {/* 右侧：介绍 + 数据 */}
          <div className="about__body">
            <p className="section__eyebrow">ABOUT ME</p>
            <h2 className="section__title">
              三大赛道
              <em className="text-gradient"> 781 条视频</em>
              <br />
              沉淀出来的编导
            </h2>
            <p className="about__intro">{profile.intro}</p>

            <div className="about__stats">
              {profile.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="stat__value text-gradient">{s.value}</div>
                  <div className="stat__label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
