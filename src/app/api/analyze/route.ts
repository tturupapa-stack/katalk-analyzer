import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `당신은 카카오톡 대화 분석 전문가입니다. 사용자가 카카오톡 대화 내보내기 텍스트를 제공하면, 특정 사용자의 말투를 분석해주세요.

반드시 아래 JSON 형식으로만 응답해주세요. 다른 텍스트는 절대 포함하지 마세요.

{
  "type": {
    "name": "말투 유형 이름 (예: 츤데레형, 리액션장인형, 문장부호중독형, 귀염뽀짝형, 할말은하는형, 공감요정형, 드라마주인공형, TMI폭격기형, 쿨내나는형, 이모티콘마스터형 등 재밌고 공유하고 싶은 유형명)",
    "emoji": "유형을 대표하는 이모지 1개",
    "description": "이 유형에 대한 재밌는 설명 (2-3문장, 친구한테 말하듯이 친근하게)"
  },
  "habits": ["자주 쓰는 말버릇 TOP 5를 배열로 (예: 'ㅋㅋㅋ로 문장을 끝냄', '물음표를 2개 이상 씀')"],
  "emojiFrequency": {
    "kkk": 0-100 사이 숫자 (ㅋㅋ 사용 빈도 퍼센트),
    "emoticons": 0-100 사이 숫자 (이모티콘/이모지 사용 빈도),
    "exclamation": 0-100 사이 숫자 (느낌표 사용 빈도)
  },
  "styleScores": {
    "friendly": 0-100 (친근함),
    "formal": 0-100 (격식),
    "humor": 0-100 (유머),
    "energy": 0-100 (에너지),
    "sensitivity": 0-100 (섬세함),
    "uniqueness": 0-100 (독특함)
  },
  "summary": "한줄 총평 (재밌고 공유하고 싶은 문장, SNS에 올리고 싶을 정도로 위트있게)",
  "username": "분석한 사용자의 이름"
}

분석 시 주의사항:
- 대화에서 가장 많이 발언한 사용자를 분석 대상으로 선택하세요 (또는 사용자가 지정한 경우 해당 사용자)
- 유형 이름은 ~형으로 끝나야 하며, 재미있고 바이럴에 적합해야 합니다
- 한줄 총평은 친구에게 공유하고 싶을 만큼 위트있어야 합니다
- 말버릇은 구체적인 예시를 포함해주세요
- 모든 점수는 정수여야 합니다`;

export async function POST(request: NextRequest) {
  try {
    const { chatText } = await request.json();

    if (!chatText || typeof chatText !== "string") {
      return NextResponse.json(
        { error: "대화 내용을 입력해주세요." },
        { status: 400 }
      );
    }

    if (chatText.length < 50) {
      return NextResponse.json(
        { error: "대화 내용이 너무 짧습니다. 더 많은 대화를 붙여넣어주세요." },
        { status: 400 }
      );
    }

    // Truncate to ~8000 chars to stay within token limits
    const truncatedText = chatText.slice(0, 8000);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `다음 카카오톡 대화를 분석해주세요:\n\n${truncatedText}`,
        },
      ],
      temperature: 0.8,
      max_tokens: 1000,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "분석 결과를 생성하지 못했습니다." },
        { status: 500 }
      );
    }

    const result = JSON.parse(content);

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error("Analysis error:", error);

    if (error instanceof Error && error.message?.includes("API key")) {
      return NextResponse.json(
        { error: "API 키가 설정되지 않았습니다." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "분석 중 오류가 발생했습니다. 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
