'use client'
import { useState } from "react";
import { Filter } from 'bad-words';

import { Editor } from "@tinymce/tinymce-react";
class CustomFilter extends Filter {
  constructor() {
    super();

    // Add extra sensitive words here
    this.addWords(
      "suicide",
    );
  }

  // Override the default replaceWord
  replaceWord(word: string) {
    // Keep first character, replace rest with *
    if (word.length > 1) {
      return word[0] + "*".repeat(word.length - 1);
    }
    return "*";
  }
}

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
  const filter = new CustomFilter();
  const [selectedFeed, setSelectedFeed] = useState("MSN News");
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

    const newValue = filter.clean(value);

    setFormData({ ...formData, [name]: newValue });
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    // Title
    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    // Image URL
    if (!formData.imageUrl?.trim()) {
      newErrors.imageUrl = "Image URL is required";
    } else if (!/^https?:\/\/.+/.test(formData.imageUrl)) {
      newErrors.imageUrl = "Image URL must be a valid URL";
    }

    // Promo Image URL
    if (!formData.promoImage?.trim()) {
      newErrors.promoImage = "Promo image URL is required";
    } else if (!/^https?:\/\/.+/.test(formData.promoImage)) {
      newErrors.promoImage = "Promo image URL must be a valid URL";
    }



    // Language
    if (!formData.language.trim()) {
      newErrors.language = "Language is required";
    }

    // Publish Date
    if (!formData.publishDate.trim()) {
      newErrors.publishDate = "Publish Date is required";
    } else {
      const selectedDate = new Date(formData.publishDate);
      const now = new Date();
      const oneYearLater = new Date();
      oneYearLater.setFullYear(now.getFullYear() + 1);

      if (selectedDate > oneYearLater) {
        newErrors.publishDate = "Publish Date cannot be more than 1 year from today";
      }
    }

    // Body
    if (!formData.body.trim()) {
      newErrors.body = "Body is required";
    } else if (formData.body.length < 100) {
      newErrors.body = "Body must have at least 100 characters";
    }

    return newErrors;
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      console.log("Form Submitted", { type: selectedFeed, ...formData });
    }
  };


  return (
    <div className="p-[20px]">
      <div className="max-w-5xl mx-auto p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
        <h1 className="text-3xl font-semibold text-gray-800 mb-8 text-center">
          Post Validation Form for {selectedFeed}
        </h1>
        <div className="mb-[10px]">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Feed <span className="text-red-500">*</span>
          </label>
          <select
            name="feed"
            value={selectedFeed}
            onChange={(e) => {
              setSelectedFeed(e.target.value);
            }}
            className="w-full border border-gray-300 rounded-lg p-3 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="MSN News">MSN Feed</option>
            <option value="Google News">Google News</option>
            <option value="Yahoo News">Yahoo News</option>
          </select>
        </div>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* 2-column grid for shorter fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Enter post title"
                required
              />
              {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image URL <span className="text-red-500">*</span>
              </label>
              <input
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="https://example.com/image.jpg"
                required
              />
              {errors.imageUrl && <p className="text-red-500 text-sm mt-1">{errors.imageUrl}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Promo Image URL
              </label>
              <input
                name="promoImage"
                value={formData.promoImage}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="https://example.com/promo.jpg"
              />
              {errors.promoImage && <p className="text-red-500 text-sm mt-1">{errors.promoImage}</p>}
            </div>



            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Language <span className="text-red-500">*</span>
              </label>
              <input
                name="language"
                value={formData.language}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="en / fr / hi"
                required
              />
              {errors.language && <p className="text-red-500 text-sm mt-1">{errors.language}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Publish Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="publishDate"
                value={formData.publishDate}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                required
              />
              {errors.publishDate && <p className="text-red-500 text-sm mt-1">{errors.publishDate}</p>}
            </div>
          </div>

          {/* Full-width fields */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Abstract
            </label>
            <textarea
              name="abstract"
              value={formData.abstract}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none min-h-[100px]"
              placeholder="Enter a short abstract"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Body <span className="text-red-500">*</span>
            </label>
            
            <Editor
              apiKey="7l9kck1lexp2mjlw996tcjvq3r265knp53dnepscfituq94x"
              value={formData.body}
              onEditorChange={(content) => {
                const newValue = filter.clean(content);

                setFormData((prev) => ({
                  ...prev,
                  body: newValue,
                }));

                // remove error for body if exists
                if (errors.body) {
                  setErrors((prev) => {
                    const newErrors = { ...prev };
                    delete newErrors.body;
                    return newErrors;
                  });
                }
              }}
              init={{
                height: 300,
                menubar: false,
                plugins: [
                  "anchor",
                  "autolink",
                  "charmap",
                  "codesample",
                  "emoticons",
                  "link",
                  "lists",
                  "media",
                  "searchreplace",
                  "table",
                  "visualblocks",
                  "wordcount",
                  "checklist",
                  "mediaembed",
                  "casechange",
                  "formatpainter",
                  "pageembed",
                  "a11ychecker",
                  "tinymcespellchecker",
                  "permanentpen",
                  "powerpaste",
                  "advtable",
                  "advcode",
                  "advtemplate",
                  "mentions",
                  "tinycomments",
                  "tableofcontents",
                  "footnotes",
                  "mergetags",
                  "autocorrect",
                  "typography",
                  "inlinecss",
                  "markdown",
                  "importword",
                  "exportword",
                  "exportpdf",
                ],
                toolbar:
                  "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link media table | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat",
                tinycomments_mode: "embedded",
                tinycomments_author: "Author name",
              }}
            />
            {errors.body && <p className="text-red-500 text-sm mt-1">{errors.body}</p>}
          </div>


          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
            >
              Submit Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
