"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const getApiBaseUrl = () => {
  const configuredBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL;

  if (configuredBaseUrl) {
    return configuredBaseUrl.replace(/\/+$/, "");
  }

  if (typeof window !== "undefined") {
    return `${window.location.origin}/api`;
  }

  return "http://localhost:8000/api";
};

export const Comment = ({ blogid, comments }) => {
  const t = useTranslations("home");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [commentsList, setCommentsList] = useState(comments || []);

  useEffect(() => {
    setCommentsList(comments || []);
  }, [comments]);

  const refreshComments = async () => {
    try {
      const apiBaseUrl = getApiBaseUrl();
      const res = await fetch(`${apiBaseUrl}/blogs/comments/${blogid}`, {
        method: "GET",
        cache: "no-store",
      });

      if (!res.ok) {
        return;
      }

      const result = await res.json();
      if (result?.success) {
        setCommentsList(result.data || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const formData = new FormData(e.target);

      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        content: formData.get("content"),
        blogId: Number(blogid),
      };
      const apiBaseUrl = getApiBaseUrl();
      const res = await fetch(`${apiBaseUrl}/blogs/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.message || "حدث خطأ أثناء إرسال التعليق");
      }

      const optimisticComment = {
        id: result?.data?.id || Date.now(),
        name: data.name,
        email: data.email,
        content: data.content,
        blogId: data.blogId,
        createdAt: new Date().toISOString(),
      };

      setCommentsList((prev) => [optimisticComment, ...(prev || [])]);
      setMessage(result.message || "تم إرسال التعليق بنجاح");
      await refreshComments();
      e.target.reset();
    } catch (err) {
      setError(err.message || "حدث خطأ غير متوقع");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section>
      <div className="w-full">
        {commentsList?.length > 0 && (
          <div className="mb-12">
            <h3 className="mb-6 text-2xl font-bold text-[#1F2937]">
              التعليقات ({commentsList.length})
            </h3>

            <div className="space-y-4">
              {commentsList.map((comment) => (
                <div
                  key={comment.id}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#11613A] text-lg font-bold text-white">
                        {comment.name?.charAt(0)}
                      </div>

                      <div>
                        <h4 className="font-bold text-[#1F2937]">
                          {comment.name}
                        </h4>

                        <p className="text-sm text-[#9CA3AF]">
                          {new Date(comment.createdAt).toLocaleDateString(
                            "ar-EG",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            },
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="leading-8 text-[#4B5563]">{comment.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        <h2 className="mb-10 text-right text-4xl font-bold text-[#1F2937]">
          {t("blog.commentSectionTitle")}
        </h2>

        <form onSubmit={addComment} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <input
              name="name"
              type="text"
              required
              placeholder={t("blog.commentPlaceholderName")}
              className="h-14 rounded-lg bg-[#F5F5F5] px-5 text-right outline-none placeholder:text-[#9CA3AF]"
            />

            <input
              name="email"
              type="email"
              required
              placeholder={t("blog.commentPlaceholderEmail")}
              className="h-14 rounded-lg bg-[#F5F5F5] px-5 text-right outline-none placeholder:text-[#9CA3AF]"
            />
          </div>

          <textarea
            name="content"
            rows={8}
            required
            placeholder={t("blog.commentPlaceholderText")}
            className="w-full rounded-lg bg-[#F5F5F5] p-5 text-right outline-none placeholder:text-[#9CA3AF]"
          />

          <div className="flex items-start justify-start gap-2">
            <input
              id="saveInfo"
              type="checkbox"
              className="mt-1 h-4 w-4 accent-[#11613A]"
            />

            <label
              htmlFor="saveInfo"
              className="text-right text-sm text-[#6B7280]"
            >
              {t("blog.commentSaveInfo")}
            </label>
          </div>

          {message && (
            <div className="rounded-lg border !border-green-200 !bg-green-50 !p-4 !text-green-700">
              {message}
            </div>
          )}

          {error && (
            <div className="rounded-lg border !bg-red-50 !p-4 !text-red-700">
              {error}
            </div>
          )}

          <div className="flex justify-start">
            <button
              type="submit"
              disabled={loading}
              className="min-w-[180px] rounded-lg bg-[#11613A] px-12 py-4 font-semibold text-white transition hover:bg-[#0d4f2f] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>جاري الإرسال...</span>
                </div>
              ) : (
                t("blog.commentButton")
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
