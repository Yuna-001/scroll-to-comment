import { CommentType } from "@/types/comment";
import { NextResponse } from "next/server";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

const commentList: CommentType[] = Array.from({ length: 100 }, (_, idx) => ({
  id: idx,
  content: `댓글${idx}`,
}));

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  // page: 숫자가 아니면 기본값, 1보다 작으면 1로 보정
  const pageParam = Number(searchParams.get("page"));
  const rawPage = Number.isFinite(pageParam)
    ? Math.floor(pageParam)
    : DEFAULT_PAGE;
  const page = Math.max(DEFAULT_PAGE, rawPage);

  // limit(한 페이지당 질문 개수): 숫자가 아니면 기본값, 1보다 작으면 기본값, 최대 MAX_LIMIT까지만 허용
  const limitParam = Number(searchParams.get("limit"));
  const rawLimit = Number.isFinite(limitParam) ? limitParam : DEFAULT_LIMIT;
  const baseLimit = rawLimit > 0 ? Math.floor(rawLimit) : DEFAULT_LIMIT;
  const limit = Math.min(Math.max(baseLimit, 1), MAX_LIMIT);

  const totalCount = commentList.length;

  const totalPages = Math.ceil(totalCount / limit);
  const hasNextPage = page < totalPages;

  const items = commentList.slice((page - 1) * limit, page * limit);

  return NextResponse.json(
    {
      items,
      page,
      limit,
      totalCount,
      totalPages,
      hasNextPage,
    },
    { status: 200 },
  );
}
