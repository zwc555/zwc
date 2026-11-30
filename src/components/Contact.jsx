import { profile } from '../data.js'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__bg">
        <span className="blob blob--1" />
        <span className="blob blob--2" />
      </div>

      <div className="container contact__inner">
        <p className="section__eyebrow">LET'S CREATE</p>
        <h2 className="contact__title">
          下一个 <em className="text-gradient">爆款</em>
          <br />
          从一次对话开始
        </h2>
        <p className="contact__sub">
          无论是一个新账号从 0 到 1 起号，还是一条片子从创意到成片，
          都欢迎来聊聊你的想法。
        </p>

        <div className="contact__actions">
          <a className="btn btn--gradient btn--lg" href={`tel:${profile.phone}`}>
            ✆ {profile.phone}
          </a>
          <a className="btn btn--ghost btn--lg" href={`mailto:${profile.email}`}>
            ✉ {profile.email}
          </a>
        </div>

        <div className="contact__meta">
          <span>{profile.location}</span>
          <span className="contact__meta-dot" />
          <span>求职意向：{profile.jobIntent}</span>
          <span className="contact__meta-dot" />
          <span>随时到岗</span>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <span className="footer__logo">✦ {profile.name} · 短视频编导</span>
          <span className="footer__copy">© 2026 张文超 · 个人作品集 · 保留所有权利</span>
        </div>
      </footer>
    </section>
  )
}
