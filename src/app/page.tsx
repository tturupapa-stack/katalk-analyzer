"use client";

import Link from "next/link";

const EXAMPLE_TYPES = [
  {
    emoji: "😤",
    name: "츤데레형",
    desc: "겉으론 시크한데 답장은 1초컷",
    color: "from-red-100 to-pink-100",
    border: "border-pink-200",
  },
  {
    emoji: "😂",
    name: "리액션장인형",
    desc: "ㅋㅋㅋㅋㅋ가 기본 5개 이상",
    color: "from-yellow-100 to-orange-100",
    border: "border-orange-200",
  },
  {
    emoji: "❗",
    name: "문장부호중독형",
    desc: "느낌표 없이는 문장을 끝낼 수 없는!!",
    color: "from-purple-100 to-violet-100",
    border: "border-violet-200",
  },
  {
    emoji: "🥺",
    name: "귀염뽀짝형",
    desc: "~이야, ~해쥬, 이모티콘 필수",
    color: "from-pink-100 to-rose-100",
    border: "border-rose-200",
  },
  {
    emoji: "😎",
    name: "쿨내나는형",
    desc: "읽씹은 기본, 답장은 단답",
    color: "from-blue-100 to-cyan-100",
    border: "border-cyan-200",
  },
  {
    emoji: "📝",
    name: "TMI폭격기형",
    desc: "안 물어봐도 다 알려주는 정보통",
    color: "from-green-100 to-emerald-100",
    border: "border-emerald-200",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient pt-16 pb-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Floating emojis */}
          <div className="relative mb-6">
            <span className="absolute -left-2 top-0 text-4xl animate-float opacity-60 sm:text-5xl sm:-left-8">
              💬
            </span>
            <span className="absolute -right-2 top-4 text-3xl animate-float-delayed opacity-60 sm:text-4xl sm:-right-8">
              🤔
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight">
              <span className="gradient-text">카톡 말투</span>
              <br />
              <span className="text-gray-800">AI 분석기</span>
            </h1>
          </div>

          <p className="text-lg sm:text-xl text-gray-600 mb-3 font-medium">
            내 카톡 말투는 어떤 유형일까?
          </p>
          <p className="text-sm sm:text-base text-gray-400 mb-10">
            카카오톡 대화를 붙여넣으면 AI가 분석해드립니다
          </p>

          {/* CTA Button */}
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-bold text-white card-gradient shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <span>내 말투 분석하기</span>
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>

          {/* Stats */}
          <div className="mt-10 flex justify-center gap-8 text-sm text-gray-400">
            <div>
              <span className="block text-2xl font-bold text-gray-700">
                10+
              </span>
              말투 유형
            </div>
            <div className="w-px bg-gray-200" />
            <div>
              <span className="block text-2xl font-bold text-gray-700">
                AI
              </span>
              GPT-4o 분석
            </div>
            <div className="w-px bg-gray-200" />
            <div>
              <span className="block text-2xl font-bold text-gray-700">
                무료
              </span>
              완전 무료
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 text-gray-800">
            이렇게 사용해요
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-4">
            {[
              {
                step: "1",
                emoji: "📱",
                title: "카톡 대화 내보내기",
                desc: "카카오톡 → 대화방 → 설정 → 대화 내보내기",
              },
              {
                step: "2",
                emoji: "📋",
                title: "대화 붙여넣기",
                desc: "내보낸 대화 텍스트를 복사해서 붙여넣기",
              },
              {
                step: "3",
                emoji: "✨",
                title: "AI 분석 결과 확인",
                desc: "재밌는 말투 유형과 분석 결과를 확인!",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex-1 text-center p-6 rounded-2xl bg-gray-50 hover:bg-gradient-brand transition-colors duration-300"
              >
                <div className="text-4xl mb-3">{item.emoji}</div>
                <div className="inline-flex items-center justify-center w-7 h-7 rounded-full card-gradient text-white text-sm font-bold mb-3">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example Types */}
      <section className="py-16 px-4 bg-gradient-brand">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 text-gray-800">
            당신은 어떤 유형?
          </h2>
          <p className="text-center text-gray-500 mb-10">
            AI가 분석하는 말투 유형 예시
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {EXAMPLE_TYPES.map((type) => (
              <div
                key={type.name}
                className={`p-4 rounded-2xl bg-gradient-to-br ${type.color} border ${type.border} hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default`}
              >
                <div className="text-3xl mb-2">{type.emoji}</div>
                <h3 className="font-bold text-gray-800 text-sm sm:text-base">
                  {type.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  {type.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 bg-white text-center">
        <div className="max-w-lg mx-auto">
          <p className="text-5xl mb-4">🧐</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
            궁금하지 않으세요?
          </h2>
          <p className="text-gray-500 mb-8">
            내 카톡 말투가 친구들 눈에 어떻게 보이는지
          </p>
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-bold text-white card-gradient shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            지금 분석하기
          </Link>

          {/* Coming soon */}
          <div className="mt-12 p-4 rounded-2xl bg-gradient-brand inline-block">
            <p className="text-sm font-medium text-brand-purple">
              🔮 Coming Soon: 친구 궁합 보기 (v1.1)
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-4 text-center text-xs text-gray-400 border-t border-gray-100">
        <p>카톡 말투 AI 분석기 | 대화 내용은 분석 후 저장되지 않습니다</p>
      </footer>
    </main>
  );
}
