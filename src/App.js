import React, { useState } from 'react';
import './App.css'; // 스타일 파일 불러오기

const SONG_DATA = {
  jinseong: [
    "가까운듯먼그대여",
    "고백",
    "그대나를일으켜주면",
    "그대 입술이",
    "그녀가 웃었죠",
    "그밤그밤",
    "그러나밤",
    "깊은밤을날아서",
    "낮달",
    "너라는별",
    "너를보내고",
    "네생각",
    "노래방에서",
    "내사랑내곁에",
    "나무",
    "당신과는천천히",
    "되돌리다",
    "뜨거운여름밤은가고",
    "물그림",
    "밤",
    "밤새",
    "봄비",
    "북두칠성",
    "빗속으로",
    "사랑 TWO",
    "사랑의시",
    "사랑했나봐",
    "사말어사",
    "시원한 여자",
    "스쳐간다",
    "아스라이",
    "어려운 여자",
    "여수밤바다",
    "잠시만안녕",
    "정말로 사랑한다면",
    "첫사랑",
    "친구",
    "추여비",
    "초록을 거머쥔 우리는",
    "흰수염고래",
    "falling",
    "November Rain",
    "wish",
    "아무렇지 않은 사람"
  ],
  gaseong: [
    "모래시계",
    "행복하지 말아요",
    "기억의빈자리",
    "같은시간속의너",
    "걸음을 멈추는 날",
    "그대그대그대",
    "너를그린우주",
    "너로자유롭다",
    "넘쳐흘러",
    "마음이말하는행복",
    "마지막재회",
    "비로소너에게도착했다",
    "사랑결코시들리지않는",
    "시작의아이",
    "오늘도 빛나는 너에게",
    "say yes"
  ]
};

function App() {
  const [jinseongPick, setJinseongPick] = useState(null);
  const [gaseongPick, setGaseongPick] = useState(null);

  const pickRandom = (type) => {
    const list = SONG_DATA[type];
    const randomIndex = Math.floor(Math.random() * list.length);

    if (type === 'jinseong') {
      setJinseongPick(list[randomIndex]);
    } else {
      setGaseongPick(list[randomIndex]);
    }
  };

  return (
      <div className="container">
        <header className="header">
          <h1 className="title">🎤 코노 랜덤 추천</h1>
        </header>

        <div className="grid">
          <div className="card card-red">
            <h2 className="category-title text-red">진성</h2>

            <div className="result-box">
              {jinseongPick ? (
                  <div className="song-title">{jinseongPick}</div>
              ) : (
                  <span className="placeholder">?</span>
              )}
            </div>

            <button
                className="button btn-red"
                onClick={() => pickRandom('jinseong')}
            >
              뽑기
            </button>
          </div>

          <div className="card card-blue">
            <h2 className="category-title text-blue">가성</h2>

            <div className="result-box">
              {gaseongPick ? (
                  <div className="song-title">{gaseongPick}</div>
              ) : (
                  <span className="placeholder">?</span>
              )}
            </div>

            <button
                className="button btn-blue"
                onClick={() => pickRandom('gaseong')}
            >
              뽑기
            </button>
          </div>
        </div>
      </div>
  );
}

export default App;