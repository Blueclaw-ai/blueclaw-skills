import {
  Skill,
  SkillContext,
  SkillResult,
  mergeState,
} from '../core/index.js';

interface PublishPayload {
  content: unknown;
  meta: {
    ts: number;
    tags?: string[];
  };
}

interface PublisherInput {
  content?: unknown;
  tags?: string[];
}

/**
 * Publisher skill - prepares publish payloads
 * Note: Publishing channels (webhook, stdout, etc) belong to dockyard
 */
export const publisher: Skill = {
  id: 'publisher',
  name: 'Publisher',
  version: '1.0.0',
  async execute(context: SkillContext): Promise<SkillResult> {
    try {
      const input = context.state?.input as
        | Partial<PublisherInput>
        | undefined;

      // Extract content and tags from input
      const content = input?.content ?? context.state;
      const tags = input?.tags;

      const ts = Date.now();

      // Build publish payload
      const publishPayload: PublishPayload = {
        content,
        meta: {
          ts,
          ...(tags && tags.length > 0 && { tags }),
        },
      };

      return {
        success: true,
        data: {
          publish: publishPayload,
        },
        state: mergeState(context.state, {
          publisher_last: {
            ts,
            tags: tags || [],
            contentType: typeof content,
          },
        }),
      };
    } catch (err) {
      return {
        success: false,
        error: `Publisher skill failed: ${String(err)}`,
      };
    }
  },
};
