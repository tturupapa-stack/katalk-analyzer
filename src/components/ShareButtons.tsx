"use client";

interface ShareButtonsProps {
  text: string;
}

export default function ShareButtons({ text }: ShareButtonsProps) {
  const shareUrl = typeof window !== "undefined" ? window.location.origin : "";
  const shareText = `${text}\n\n내 카톡 말투도 분석해보기`;

  const shareToTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank", "width=600,height=400");
  };

  const shareToKakao = () => {
    // Copy to clipboard as fallback (Kakao SDK needs app key)
    const fullText = `${shareText}\n${shareUrl}`;
    navigator.clipboard.writeText(fullText).then(() => {
      alert("클립보드에 복사되었습니다! 카카오톡에 붙여넣기 해주세요.");
    });
  };

  const shareToInstagram = () => {
    // Instagram doesn't have a direct share URL, so copy text
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`).then(() => {
      alert(
        "클립보드에 복사되었습니다! 인스타그램 스토리에 붙여넣기 해주세요."
      );
    });
  };

  const copyLink = () => {
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`).then(() => {
      alert("복사 완료!");
    });
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-gray-500 font-medium">결과 공유하기</p>
      <div className="flex gap-3">
        {/* KakaoTalk */}
        <button
          onClick={shareToKakao}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-kakao-yellow hover:brightness-95 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          aria-label="카카오톡 공유"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#3C1E1E">
            <path d="M12 3C6.48 3 2 6.58 2 10.94c0 2.8 1.86 5.27 4.66 6.67-.15.53-.96 3.4-.99 3.62 0 0-.02.17.09.24.11.06.24.01.24.01.32-.04 3.7-2.44 4.28-2.85.55.08 1.13.12 1.72.12 5.52 0 10-3.58 10-7.94S17.52 3 12 3z" />
          </svg>
        </button>

        {/* Twitter/X */}
        <button
          onClick={shareToTwitter}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-black hover:bg-gray-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          aria-label="트위터 공유"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </button>

        {/* Instagram */}
        <button
          onClick={shareToInstagram}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 hover:brightness-110 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          aria-label="인스타그램 공유"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </button>

        {/* Copy Link */}
        <button
          onClick={copyLink}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          aria-label="링크 복사"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="#4B5563"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
