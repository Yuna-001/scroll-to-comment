import { useEffect, useState } from "react";
import { CommentList } from "./comment-list";

export function OpenRecommentButton({
  commentId,
  defaultOpen = false,
  targetRecommentId = null,
}: {
  commentId: number;
  defaultOpen?: boolean;
  targetRecommentId?: number | null;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  useEffect(() => {
    if (defaultOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsOpen(true);
    }
  }, [defaultOpen]);

  return (
    <div className="bg-gray-100">
      <div className="mb-2 flex justify-between px-3 pt-3">
        <div>댓글{commentId}의 대댓글</div>
        <button
          className="cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? "접기" : "펼치기"}
        </button>
      </div>

      {isOpen && (
        <CommentList
          items={[]}
          limit={10}
          initialPage={0}
          initialHasNextPage={true}
          url={`/api/comments/${commentId}/recomments`}
          type="recomment"
          targetId={targetRecommentId}
        />
      )}
    </div>
  );
}
