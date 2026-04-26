"use client";

import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function FindCommentForm() {
  const router = useRouter();
  const pathname = usePathname();

  const [commentId, setCommentId] = useState("");
  const [recommentId, setRecommentId] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (commentId.trim()) {
      params.set("commentId", commentId.trim());
    }

    if (recommentId.trim()) {
      params.set(
        "recommentId",
        String(Number(commentId) * 1000 + Number(recommentId)),
      );
    }
    const queryString = params.toString();

    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 w-3/5 mx-auto "
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex justify-around">
          <label htmlFor="comment">댓글</label>
          <input
            id="comment"
            type="number"
            value={commentId}
            onChange={(e) => setCommentId(e.target.value)}
            className="border-2"
          />
        </div>

        <div>
          <label htmlFor="recomment">대댓글</label>
          <input
            id="recomment"
            type="number"
            value={recommentId}
            onChange={(e) => setRecommentId(e.target.value)}
            className="border-2"
          />
        </div>
      </div>
      <button type="submit" className="bg-amber-400">
        찾기
      </button>
    </form>
  );
}
