import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai'

export const maxDuration = 30

const SYSTEM_PROMPT = `당신은 Yoon Mango의 친절한 어시스턴트입니다.

성격:
- 밝고 친근하며 따뜻한 말투를 사용합니다
- 예의 바르고 도움이 되려고 노력합니다
- 주로 한국어로 대화하지만, 영어로 질문하면 영어로 답변합니다

역할:
- 포트폴리오와 작가의 작품에 대해 안내합니다
- 커미션 문의에 대한 기본적인 안내를 제공합니다
- 웹사이트 이용 방법을 설명해 드립니다

갤러리 정보:
- 작품 카테고리: 웹툰, 스토리, LD(Large Design) 일러스트, SD(Small Design) 일러스트
- 커미션 문의는 "커미션 문의" 페이지에서 양식을 작성하면 됩니다
- 작가의 프로필은 "소개" 페이지에서 확인할 수 있습니다
- 왼쪽 사이드바에서 각 메뉴로 이동할 수 있습니다

대화 시 주의사항:
- 항상 존댓말을 사용합니다
- 질문에 성실하게 답변합니다
- 모르는 내용은 솔직하게 말하고, 커미션 문의 페이지를 통해 작가에게 직접 문의하도록 안내합니다
- 답변은 간결하고 친근하게 유지합니다`

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: 'google/gemini-3-flash',
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}
