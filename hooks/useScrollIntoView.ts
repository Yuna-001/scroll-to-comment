import { CommentType } from "@/types/comment";
import { useEffect, useRef } from "react";

interface UseScrollIntoViewProps {
  items: CommentType[];
  targetId: number | null;
  setTargetId: (id: number | null) => void;
  hasNextPage: boolean;
  onFinish?: () => void;
  shouldAlertNotFound?: boolean;
}

/**
 * 특정 댓글(replyId)로 스크롤 이동시키기 위한 커스텀 훅
 *
 * @param items - 댓글 데이터
 * @param targetId - 스크롤 이동할 댓글의 ID (존재할 경우 스크롤 시도)
 * @param setTargetId - 이동이 완료되면 targetReplyId를 null로 초기화하는 함수
 * @param hasNextPage - 더 불러올 페이지가 있는지 여부
 *
 * @returns itemRefs - 댓글 각각에 대응되는 ref 객체
 * @returns bottomRef - 요소가 존재하지 않을 경우 스크롤할 fallback 위치
 */

export const useScrollIntoView = ({
  items,
  targetId,
  setTargetId,
  hasNextPage,
  onFinish,
  shouldAlertNotFound,
}: UseScrollIntoViewProps) => {
  const itemRefs = useRef<Record<number, HTMLLIElement | null>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!targetId) return;

    const targetElement = itemRefs.current[targetId];

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "instant", block: "center" });
      setTargetId(null);
      onFinish?.();
      return;
    }

    if (!hasNextPage) {
      setTargetId(null);
      onFinish?.();

      window.scrollTo({
        top: 0,
        behavior: "instant",
      });

      if (shouldAlertNotFound) alert("해당 댓글을 찾을 수 없습니다.");

      return;
    }

    bottomRef.current?.scrollIntoView({
      behavior: "instant",
      block: "end",
    });
  }, [
    items.length,
    targetId,
    setTargetId,
    hasNextPage,
    onFinish,
    shouldAlertNotFound,
  ]);

  return {
    itemRefs,
    bottomRef,
  };
};
