import { AiChatApi } from '@ballware/meta-api';
import { Observable, of } from 'rxjs';

const chatUrl = (aiChatBaseUrl: string) => (
  context: string
): Observable<string> => {

  const baseUrl = aiChatBaseUrl.endsWith('/') ? aiChatBaseUrl.slice(0, -1) : aiChatBaseUrl;

  const targetUrl = new URL(`${baseUrl}/${encodeURIComponent(context)}`);

  return of(targetUrl.toString());
};

/**
 * Create adapter for building the LLM chat URL of ballware.llm.service
 * @param aiChatBaseUrl Base URL for the chat UI of the LLM service
 * @returns Adapter object providing chat URL operations
 */
export function createAiChatApi(
  aiChatBaseUrl: string
): AiChatApi {
  return {
    chatUrl: chatUrl(aiChatBaseUrl)
  };
}