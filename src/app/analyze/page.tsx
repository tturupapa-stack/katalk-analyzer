"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LoadingAnalysis from "@/components/LoadingAnalysis";

const PLACEHOLDER_TEXT = `[카카오톡 대화 내보내기 예시]

2024년 1월 15일 오후 3:22, 김철수 : 야 오늘 뭐해?
2024년 1월 15일 오후 3:23, 박영희 : 아 나?? 집에 있지ㅋㅋㅋ
2024년 1월 15일 오후 3:23, 김철수 : ㅋㅋㅋㅋㅋ 진짜??
2024년 1월 15일 오후 3:24, 박영희 : ㅇㅇ 왜왜!! 뭔데!!
2024년 1월 15일 오후 3:24, 김철수 : 아니 그냥ㅎㅎ

이런 식으로 카카오톡에서 내보낸
대화 내용을 붙여넣어주세요!`;

export default function AnalyzePage() {
  const router = useRouter();
  const [chatText, setChatText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const charCount = chatText.length;
  const isValid = charCount >= 50;

  const handleAnalyze = async () => {
    if (!isValid) {
      setError("대화 내용이 너무 짧아요! 최소 50자 이상 붙여넣어주세요.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "분석 중 오류가 발생했습니다.");
      }

      // Store result in sessionStorage and navigate
      sessionStorage.setItem("analysisResult", JSON.stringify(data));
      router.push("/result");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "분석 중 오류가 발생했습니다. 다시 시도해주세요."
      );
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingAnalysis />;
  }

  return (
    <main className="min-h-screen hero-gradient">
      {/* Header */}
      <header className="px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link
            href="/"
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
            <span className="text-sm font-medium">홈으로</span>
          </Link>
          <h1 className="text-sm font-bold gradient-text">카톡 말투 AI 분석기</h1>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 pb-12 pt-4">
        <div className="max-w-2xl mx-auto">
          {/* Title */}
          <div className="text-center mb-8">
            <span className="text-5xl mb-4 block">💬</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
              카톡 대화를 붙여넣어주세요
            </h2>
            <p className="text-gray-500 text-sm sm:text-base">
              카카오톡 → 대화방 → ⋮ → 대화 내보내기 → 텍스트 복사
            </p>
          </div>

          {/* Textarea */}
          <div className="relative">
            <div className="result-card-border">
              <div className="result-card-inner p-1">
                <textarea
                  value={chatText}
                  onChange={(e) => {
                    setChatText(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder={PLACEHOLDER_TEXT}
                  className="w-full h-72 sm:h-80 p-4 rounded-[calc(1.5rem-7px)] resize-none focus:outline-none text-sm sm:text-base text-gray-700 placeholder:text-gray-300 bg-white"
                />
              </div>
            </div>

            {/* Character count */}
            <div className="flex justify-between items-center mt-3 px-1">
              <div className="flex items-center gap-2">
                {charCount > 0 && (
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      isValid
                        ? "bg-green-100 text-green-600"
                        : "bg-orange-100 text-orange-500"
                    }`}
                  >
                    {isValid ? "✓ 분석 가능" : "50자 이상 필요"}
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-400">
                {charCount.toLocaleString()}자
              </span>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-100">
              <p className="text-sm text-red-500 font-medium text-center">
                {error}
              </p>
            </div>
          )}

          {/* Analyze button */}
          <button
            onClick={handleAnalyze}
            disabled={!isValid}
            className={`w-full mt-6 py-4 rounded-2xl text-lg font-bold transition-all duration-300 ${
              isValid
                ? "text-white card-gradient shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {isValid ? "🔍 AI로 말투 분석하기" : "대화 내용을 붙여넣어주세요"}
          </button>

          {/* Tips */}
          <div className="mt-8 p-4 rounded-2xl bg-white/80 border border-gray-100">
            <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
              <span>💡</span> 더 정확한 분석을 위한 팁
            </h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-start gap-2">
                <span className="text-brand-purple mt-0.5">•</span>
                대화가 많을수록 분석이 정확해요 (100줄 이상 추천)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-purple mt-0.5">•</span>
                1:1 대화보다 그룹 채팅이 더 재밌는 결과가 나와요
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-purple mt-0.5">•</span>
                대화 내용은 분석 후 저장되지 않아요 🔒
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
