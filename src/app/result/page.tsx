"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RadarChart from "@/components/RadarChart";
import ShareButtons from "@/components/ShareButtons";
import type { AnalysisResult } from "@/types/analysis";

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("analysisResult");
    if (!stored) {
      router.push("/analyze");
      return;
    }
    setResult(JSON.parse(stored));
    // Trigger animations after mount
    requestAnimationFrame(() => setAnimate(true));
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen bg-gradient-brand flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce-slow">⏳</div>
          <p className="text-gray-500">결과를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  const shareText = `나의 카톡 말투 유형: ${result.type.emoji} ${result.type.name}\n"${result.summary}"`;

  return (
    <main className="min-h-screen bg-gradient-brand pb-12">
      {/* Header */}
      <header className="px-4 py-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link
            href="/analyze"
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="text-sm font-medium">다시 분석하기</span>
          </Link>
          <h1 className="text-sm font-bold gradient-text">분석 결과</h1>
        </div>
      </header>

      <div className="px-4 pt-2">
        <div className="max-w-lg mx-auto">
          {/* Result Card - designed for screenshot sharing */}
          <div
            className={`result-card-border transition-all duration-700 ${
              animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="result-card-inner p-6 sm:p-8">
              {/* Username */}
              <p className="text-center text-sm text-gray-400 mb-4">
                <span className="font-medium text-gray-600">
                  {result.username}
                </span>
                님의 말투 분석 결과
              </p>

              {/* Type badge */}
              <div className="text-center mb-6">
                <div className="text-6xl mb-3">{result.type.emoji}</div>
                <div className="inline-block px-5 py-2 rounded-full card-gradient">
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    {result.type.name}
                  </h2>
                </div>
                <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  {result.type.description}
                </p>
              </div>

              {/* Divider */}
              <div className="w-16 h-1 mx-auto rounded-full card-gradient mb-6" />

              {/* Habits TOP 5 */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span>🗣️</span> 말버릇 TOP 5
                </h3>
                <div className="space-y-2">
                  {result.habits.map((habit, i) => (
                    <div
                      key={i}
                      className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-500 ${
                        animate
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-4"
                      }`}
                      style={{
                        transitionDelay: `${300 + i * 100}ms`,
                        background:
                          i === 0
                            ? "linear-gradient(135deg, #FFF9DB 0%, #F3E8FF 100%)"
                            : "#F9FAFB",
                      }}
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded-full card-gradient text-white text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="text-sm text-gray-700">{habit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emoji Frequency */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span>📊</span> 사용 빈도 분석
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <FrequencyBar
                    label="ㅋㅋ"
                    value={result.emojiFrequency.kkk}
                    color="from-yellow-400 to-orange-400"
                    animate={animate}
                    delay={800}
                  />
                  <FrequencyBar
                    label="이모지"
                    value={result.emojiFrequency.emoticons}
                    color="from-purple-400 to-pink-400"
                    animate={animate}
                    delay={900}
                  />
                  <FrequencyBar
                    label="느낌표!"
                    value={result.emojiFrequency.exclamation}
                    color="from-blue-400 to-cyan-400"
                    animate={animate}
                    delay={1000}
                  />
                </div>
              </div>

              {/* Radar Chart */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span>🎯</span> 대화 스타일 점수
                </h3>
                <div className="radar-bg rounded-2xl p-4">
                  <RadarChart scores={result.styleScores} />
                </div>
              </div>

              {/* Summary */}
              <div className="p-4 rounded-2xl bg-gradient-brand text-center">
                <p className="text-xs text-gray-400 mb-1">✨ 한줄 총평</p>
                <p className="text-base sm:text-lg font-bold text-gray-800 leading-relaxed">
                  &ldquo;{result.summary}&rdquo;
                </p>
              </div>

              {/* Watermark */}
              <p className="text-center text-[10px] text-gray-300 mt-4">
                카톡 말투 AI 분석기 | katalk-analyzer
              </p>
            </div>
          </div>

          {/* Share buttons */}
          <div
            className={`mt-8 transition-all duration-700 delay-1000 ${
              animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <ShareButtons text={shareText} />
          </div>

          {/* Action buttons */}
          <div
            className={`mt-8 space-y-3 transition-all duration-700 delay-1000 ${
              animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link
              href="/analyze"
              className="block w-full py-4 rounded-2xl text-center text-lg font-bold text-white card-gradient shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              🔄 다른 대화 분석하기
            </Link>

            {/* Coming Soon CTA */}
            <div className="p-4 rounded-2xl bg-white/80 border border-purple-100 text-center">
              <p className="text-sm font-medium text-brand-purple">
                🔮 친구 궁합 보기 — Coming Soon (v1.1)
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function FrequencyBar({
  label,
  value,
  color,
  animate,
  delay,
}: {
  label: string;
  value: number;
  color: string;
  animate: boolean;
  delay: number;
}) {
  return (
    <div className="text-center">
      <div className="relative h-24 flex items-end justify-center mb-2">
        <div className="w-10 bg-gray-100 rounded-t-lg h-full relative overflow-hidden">
          <div
            className={`absolute bottom-0 w-full bg-gradient-to-t ${color} rounded-t-lg transition-all duration-1000 ease-out`}
            style={{
              height: animate ? `${value}%` : "0%",
              transitionDelay: `${delay}ms`,
            }}
          />
        </div>
      </div>
      <p className="text-xs font-bold text-gray-700">{label}</p>
      <p className="text-lg font-black gradient-text">{value}%</p>
    </div>
  );
}
