import { useState } from "react";

interface PostFormData {
  title: string;
  abstract?: string;
  body: string;
  documentSize: number;
  documentChars: number;
  classifierChars: number;
  articleBodyChars: number;
  imageUrl?: string;
  promoImage: string;
  canonicalUrl: string;
  language: string;
  publishDate: string;
}

export default function Feedpublisher() {
  const [formData, setFormData] = useState<PostFormData>({
    title: "",
    abstract: "",
    body: "",
    documentSize: 0,
    documentChars: 0,
    classifierChars: 0,
    articleBodyChars: 0,
    imageUrl: "",
    promoImage: "",
    canonicalUrl: "",
    language: "",
    publishDate: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
  };

  const validate = () => {
    let newErrors: Record<string, string> = {};

    if (!formData.title) newErrors.title = "Title is required";
    if (formData.body.length < 100)
      newErrors.body = "Body must have at least 100 characters";
    if (formData.documentSize > 524 * 1024)
      newErrors.documentSize = "File size may not exceed 524 KB";
    if (formData.documentChars > 500000)
      newErrors.documentChars = "Character count may not exceed 500,000";
    if (formData.classifierChars < 200)
      newErrors.classifierChars =
        "Classifier must have at least 200 characters";
    if (formData.articleBodyChars < 450)
      newErrors.articleBodyChars =
        "Article body must have at least 450 characters";
    if (!formData.promoImage || !/^https?:\/\//.test(formData.promoImage))
      newErrors.promoImage = "Promo image URL required";
    if (!formData.canonicalUrl || !/^https?:\/\//.test(formData.canonicalUrl))
      newErrors.canonicalUrl = "Canonical URL must be valid";
    if (!formData.language) newErrors.language = "Language is required";

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      console.log("Form Submitted", formData);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-md">
      <h1 className="text-2xl font-bold mb-4">Post Validation Form</h1>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div>
          <label className="block">Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.title && <p className="text-red-500">{errors.title}</p>}
        </div>

        <div>
          <label className="block">Abstract</label>
          <textarea
            name="abstract"
            value={formData.abstract}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block">Body</label>
          <textarea
            name="body"
            value={formData.body}
            onChange={handleChange}
            className="w-full border p-2 rounded min-h-[120px]"
          />
          {errors.body && <p className="text-red-500">{errors.body}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label>Document Size (bytes)</label>
            <input
              type="number"
              name="documentSize"
              value={formData.documentSize}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
            {errors.documentSize && (
              <p className="text-red-500">{errors.documentSize}</p>
            )}
          </div>

          <div>
            <label>Document Characters</label>
            <input
              type="number"
              name="documentChars"
              value={formData.documentChars}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
            {errors.documentChars && (
              <p className="text-red-500">{errors.documentChars}</p>
            )}
          </div>
        </div>

        <div>
          <label>Classifier Characters</label>
          <input
            type="number"
            name="classifierChars"
            value={formData.classifierChars}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.classifierChars && (
            <p className="text-red-500">{errors.classifierChars}</p>
          )}
        </div>

        <div>
          <label>Article Body Characters</label>
          <input
            type="number"
            name="articleBodyChars"
            value={formData.articleBodyChars}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.articleBodyChars && (
            <p className="text-red-500">{errors.articleBodyChars}</p>
          )}
        </div>

        <div>
          <label>Image URL</label>
          <input
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.imageUrl && <p className="text-red-500">{errors.imageUrl}</p>}
        </div>

        <div>
          <label>Promo Image URL</label>
          <input
            name="promoImage"
            value={formData.promoImage}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.promoImage && (
            <p className="text-red-500">{errors.promoImage}</p>
          )}
        </div>

        <div>
          <label>Canonical URL</label>
          <input
            name="canonicalUrl"
            value={formData.canonicalUrl}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.canonicalUrl && (
            <p className="text-red-500">{errors.canonicalUrl}</p>
          )}
        </div>

        <div>
          <label>Language</label>
          <input
            name="language"
            value={formData.language}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.language && <p className="text-red-500">{errors.language}</p>}
        </div>

        <div>
          <label>Publish Date</label>
          <input
            type="date"
            name="publishDate"
            value={formData.publishDate}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.publishDate && (
            <p className="text-red-500">{errors.publishDate}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
