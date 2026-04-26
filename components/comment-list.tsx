"use client";

import { useClearSearchParams } from "@/hooks/useClearSearchParams";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";
import { useScrollIntoView } from "@/hooks/useScrollIntoView";
import { CommentType } from "@/types/comment";
import { useCallback, useEffect, useRef, useState } from "react";
import { Comment } from "./comment";

interface CommentListProps {
  items: CommentType[];
  limit: number;
  initialPage: number;
  initialHasNextPage: boolean;
  url: string;
  type?: "comment" | "recomment";
  targetId?: number | null;
  targetCommentId?: number | null;
  targetRecommentId?: number | null;
}
export function CommentList({
  items,
  limit,
  initialPage,
  initialHasNextPage,
  url,
  type = "comment",
  targetId: initialTargetId = null,
  targetCommentId = null,
  targetRecommentId = null,
}: CommentListProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialHasNextPage);
  const [commentList, setCommentList] = useState<CommentType[]>(items);

  const pageRef = useRef<number>(initialPage);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const [targetId, setTargetId] = useState<number | null>(initialTargetId);

  const clearSearchParams = useClearSearchParams();

  const shouldAlertNotFound =
    type === "comment"
      ? targetId === targetCommentId
      : targetId === targetRecommentId;

  const { itemRefs, bottomRef } = useScrollIntoView({
    items: commentList,
    hasNextPage: hasMore,
    targetId,
    setTargetId,
    onFinish: clearSearchParams,
    shouldAlertNotFound,
  });

  useEffect(() => {
    if (initialTargetId === null) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTargetId(initialTargetId);
  }, [initialTargetId]);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);

    try {
      const nextPage = pageRef.current + 1;

      const res = await fetch(`${url}?limit=${limit}&page=${nextPage}`, {
        cache: "no-store",
      });

      if (!res.ok) {
        alert("질문 목록을 더 가져오는 데 실패했습니다.");
        return;
      }

      const result = await res.json();

      const { items: newItems, page, hasNextPage } = result;

      setCommentList((prev) => [...prev, ...newItems]);
      setHasMore(hasNextPage);
      pageRef.current = page;
    } catch {
      alert(
        "서버와 연결할 수 없습니다. 인터넷 연결을 확인한 후 다시 시도해주세요.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [hasMore, initialPage, isLoading, limit, type, url]);

  const [observe, unobserve] = useIntersectionObserver(loadMore);

  useEffect(() => {
    if (triggerRef.current) {
      if (isLoading) {
        unobserve(triggerRef.current);
      } else {
        observe(triggerRef.current);
      }
    }
  }, [isLoading, observe, unobserve]);

  return (
    <ul className="flex flex-col gap-10">
      {commentList.map(({ id, content }) => (
        <li
          className="space-y-2"
          key={id}
          ref={(el) => {
            itemRefs.current[id] = el;
          }}
        >
          <Comment
            id={id}
            content={content}
            type={type}
            targetCommentId={targetCommentId}
            targetRecommentId={targetRecommentId}
          />
        </li>
      ))}

      {hasMore && (
        <div ref={triggerRef} className="h-2 -translate-y-100 bg-transparent" />
      )}
      <div ref={bottomRef} />
    </ul>
  );
}
