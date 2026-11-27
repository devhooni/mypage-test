// 이 파일은 홈페이지의 내용과 순서를 정하는 곳입니다.
// 5주차에는 따옴표 안의 글자와 이미지 주소부터 바꿔 보세요.
import { useState } from "react";
import Detail from "./Detail";

function App() {
  // 나를 소개하는 기본 정보입니다. 원하는 내용으로 바꿔 보세요.
  const name = "오지훈";
  const introduction =
    "안녕하세요! 새로운 것을 만들고 배우는 것을 좋아하는 대학생입니다.";
  const profileImage = "image.png";

  // 배열 안의 단어를 바꾸거나, 쉼표 뒤에 새로운 단어를 추가할 수 있습니다.
  const hobbies = ["🎧 음악 듣기", "📷 사진 찍기", "☕ 카페 탐방", "러닝하기"];
  const interests = ["웹 만들기", "여행", "디자인", "농구"];

  const [intro, setIntro] = useState(false);
  const [openCareer, setOpenCareer] = useState(null);

  const careers = [
    {
      id: 1,
      title: "KDMHS",
      period: "2023 – 2025",
      detail: "Korean Digital Media High School",
    },
    {
      id: 2,
      title: "Deplois Inc.",
      period: "2025 – 현재",
      detail: "주식회사 디플로이즈 신사업개발부 소속입니다.",
    },
    {
      id: 3,
      title: "Hongik University",
      period: "2026 – 현재",
      detail: "홍익대 컴퓨터공학과 재학중입니다.",
    },
  ];

  return (
    <main className="page">
      {/* 첫 화면:  이름과 짧은 소개 */}
      <section className="hero">
        <img
          className="profile-image"
          src={profileImage}
          alt={`${name}의 프로필`}
        />
        <div>
          <p className="hello">HELLO, I AM</p>
          <h1>{name}</h1>
          <p className="introduction">{introduction}</p>
        </div>
      </section>

      <div>
        <button className="intro-button" onClick={() => setIntro(!intro)}>
          자기소개 {!intro ? "보기" : "숨기기"}
        </button>
        {intro ? (
          <p className="intro-text">
            안녕하세요! 저는 오지훈입니다. 요즘 많이 춥네요. 감기 조심하세요
          </p>
        ) : (
          ""
        )}
      </div>
      {/* 취미 카드: hobbies 배열에 있는 내용이 화면에 하나씩 나타납니다. */}
      <section>
        <h2>내가 좋아하는 것</h2>
        <div className="card-list">
          {hobbies.map((hobby) => (
            <article className="card" key={hobby}>
              <p>{hobby}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 관심사: interests 배열을 수정해 나를 더 소개해 보세요. */}
      <section className="interest-section">
        <h2>관심사</h2>
        <div className="tag-list">
          {interests.map((interest) => (
            <span className="tag" key={interest}>
              #{interest}
            </span>
          ))}
        </div>
      </section>
      <Detail></Detail>

      <section className="career-section" aria-labelledby="career-heading">
        <h2 id="career-heading">Career</h2>

        <ol className="career-list" role="list">
          {careers.map(({ id, title, period, detail }) => {
            const isOpen = openCareer === id;
            const detailId = `career-detail-${id}`;

            return (
              <li className="career-card" key={id}>
                <button
                  type="button"
                  className="career-button"
                  aria-expanded={isOpen}
                  aria-controls={detailId}
                  onClick={() => setOpenCareer(isOpen ? null : id)}
                >
                  <strong className="career-title">{title}</strong>
                  <span className="career-period">{period}</span>
                  <span className="career-toggle" aria-hidden="true" />
                </button>
                <div className="career-detail" id={detailId} hidden={!isOpen}>
                  <p>{detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
      <footer>© 2026 {name}. 나의 첫 React 홈페이지</footer>
    </main>
  );
}

export default App;
