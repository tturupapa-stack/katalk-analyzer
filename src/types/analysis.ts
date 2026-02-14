export interface AnalysisResult {
  type: {
    name: string;
    emoji: string;
    description: string;
  };
  habits: string[];
  emojiFrequency: {
    kkk: number; // ㅋㅋ usage percentage
    emoticons: number; // emoticon usage percentage
    exclamation: number; // ! usage percentage
  };
  styleScores: {
    friendly: number; // 친근함 0-100
    formal: number; // 격식 0-100
    humor: number; // 유머 0-100
    energy: number; // 에너지 0-100
    sensitivity: number; // 섬세함 0-100
    uniqueness: number; // 독특함 0-100
  };
  summary: string;
  username: string;
}
