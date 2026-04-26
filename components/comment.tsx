import { CommentType } from "@/types/comment";
import { OpenRecommentButton } from "./open-recomment-button";

export function Comment({
  id,
  content,
  type,
  targetCommentId,
  targetRecommentId,
}: CommentType & {
  type?: "comment" | "recomment";
  targetCommentId?: number | null;
  targetRecommentId?: number | null;
}) {
  const shouldOpenRecomments =
    type === "comment" && targetCommentId === id && targetRecommentId !== null;

  return (
    <div
      id={id.toString()}
      className="flex w-full flex-col gap-5 py-7 text-center"
    >
      <p>{content}</p>

      {type === "comment" && (
        <OpenRecommentButton
          commentId={id}
          defaultOpen={shouldOpenRecomments}
          targetRecommentId={targetRecommentId}
        />
      )}
    </div>
  );
}
