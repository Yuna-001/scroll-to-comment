import { CommentList } from "@/components/comment-list";
import { FindCommentForm } from "@/components/find-comment-form";
import { CommentType } from "@/types/comment";
import { PaginatedResponse } from "@/types/pagination";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    commentId?: string;
    recommentId?: string;
  }>;
}) {
  const params = await searchParams;

  const targetCommentId = params.commentId ? Number(params.commentId) : null;
  const targetRecommentId = params.recommentId
    ? Number(params.recommentId)
    : null;

  const res = await fetch("http://localhost:3000/api/comments", {
    cache: "no-store",
  });

  if (!res.ok) {
    return <>데이터 가져오기 실패</>;
  }

  const result = await res.json();

  const { items, page, limit, hasNextPage } =
    result as PaginatedResponse<CommentType>;

  return (
    <main className="w-4/5 mx-auto flex flex-col gap-10 my-15">
      <FindCommentForm />
      <section>
        <CommentList
          items={items}
          limit={limit}
          initialPage={page}
          initialHasNextPage={hasNextPage}
          url="/api/comments"
          type="comment"
          targetId={targetCommentId}
          targetCommentId={targetCommentId}
          targetRecommentId={targetRecommentId}
        />
      </section>
    </main>
  );
}
