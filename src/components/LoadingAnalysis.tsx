"use client";

import { useEffect, useState } from "react";

const LOADING_MESSAGES = [
  "대화 내용을 읽고 있어요...",
  "말투 패턴을 분석 중이에요...",
  "ㅋㅋ 사용량을 세고 있어요...",
  "이모티콘 빈도를 계산 중...",
  "말투 유형을 판별하고 있어요...",
  "재밌는 총평을 쓰는 중...",
  "거의 다 됐어요!",
];

export default function LoadingAnalysis() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) =>
        prev < LOADING_MESSAGES.length - 1 ? prev + 1 : prev
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-brand flex items-center justify-center px-4">
      <div className="text-center">
        {/* Animated emoji */}
        <div className="text-6xl mb-8 animate-bounce-slow">
          <span role="img" aria-label="분석 중">
            🔍
          </span>
        </div>

        {/* Loading dots */}
        <div className="flex justify-center gap-2 mb-6">
          <div className="w-3 h-3 rounded-full bg-brand-purple loading-dot" />
          <div className="w-3 h-3 rounded-full bg-kakao-yellow loading-dot" />
          <div className="w-3 h-3 rounded-full bg-brand-pink loading-dot" />
        </div>

        {/* Message */}
        <p className="text-lg font-medium text-gray-700 animate-fade-in">
          {LOADING_MESSAGES[messageIndex]}
        </p>

        {/* Progress bar */}
        <div className="mt-6 w-64 mx-auto h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full card-gradient rounded-full transition-all duration-1000 ease-out"
            style={{
              width: `${((messageIndex + 1) / LOADING_MESSAGES.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
