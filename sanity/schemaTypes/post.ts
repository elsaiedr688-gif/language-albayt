import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "المقالات",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "عنوان المقال",
      type: "string",
      validation: (Rule) => Rule.required().error("عنوان المقال مطلوب"),
    }),
    defineField({
      name: "slug",
      title: "الرابط (Slug - يدعم العربي القديم)",
      type: "slug",
      description:
        "اكتب السلج العربي القديم من ووردبريس هنا بدون كلمة المقالات، مثال: شركه-كشف-تسربات-المياه",
      options: {
        source: "title",
        maxLength: 160,
        slugify: (input: string) =>
          input
            .trim()
            .replace(/\s+/g, "-")
            .replace(/[^\u0600-\u06FFa-zA-Z0-9\-]/g, "")
            .replace(/-+/g, "-")
            .slice(0, 160),
      },
      validation: (Rule) => Rule.required().error("الرابط مطلوب"),
    }),
    defineField({
      name: "mainImage",
      title: "الصورة البارزة",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "النص البديل للصورة (Alt للسيو)",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "excerpt",
      title: "ملخص قصير للمقال",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "publishedAt",
      title: "تاريخ النشر",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "contentMode",
      title: "طريقة كتابة المقال",
      type: "string",
      initialValue: "editor",
      options: {
        list: [
          { title: "المحرر المرئي (تنقيط، ترقيم، روابط، صور)", value: "editor" },
          { title: "كود HTML مباشر", value: "html" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "body",
      title: "محتوى المقال (المحرر المرئي)",
      type: "array",
      hidden: ({ document }) => document?.contentMode === "html",
      of: [
        {
          type: "block",
          styles: [
            { title: "فقرة عادية", value: "normal" },
            { title: "عنوان رئيسي H2", value: "h2" },
            { title: "عنوان فرعي H3", value: "h3" },
            { title: "عنوان صغير H4", value: "h4" },
            { title: "اقتباس", value: "blockquote" },
          ],
          lists: [
            { title: "تنقيط (Bullet)", value: "bullet" },
            { title: "ترقيم (Number)", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "عريض (Bold)", value: "strong" },
              { title: "مائل (Italic)", value: "em" },
              { title: "تحته خط (Underline)", value: "underline" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "رابط (Link)",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "عنوان الرابط (URL)",
                    validation: (Rule) =>
                      Rule.uri({
                        allowRelative: true,
                        scheme: ["http", "https", "mailto", "tel"],
                      }),
                  },
                  {
                    name: "blank",
                    type: "boolean",
                    title: "فتح في تبويب جديد",
                    initialValue: true,
                  },
                ],
              },
            ],
          },
        },
        {
          type: "image",
          title: "صورة داخل المقال",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "وصف الصورة (Alt)",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "htmlContent",
      title: "كود المقال (HTML)",
      type: "text",
      rows: 18,
      description: "الصق كود HTML الجاهز هنا (h2, p, ul, ol, a, img...)",
      hidden: ({ document }) => document?.contentMode !== "html",
    }),
    defineField({
      name: "seoTitle",
      title: "عنوان السيو (Meta Title)",
      type: "string",
    }),
    defineField({
      name: "seoDescription",
      title: "وصف السيو (Meta Description)",
      type: "text",
      rows: 2,
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
      subtitle: "slug.current",
    },
  },
});