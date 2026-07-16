import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ClipLoader } from "react-spinners";
import toast from "react-hot-toast";

import MainLayout from "../layouts/MainLayout";

function Review() {
  const { fileId } = useParams();

  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState(null);

  useEffect(() => {
    fetchReview();
  }, []);

  const fetchReview = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/review/full/${fileId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch review");
      }

      const data = await response.json();

      setReview(data);

      toast.success("AI Review Generated Successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Unable to generate review.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/review/pdf/${review.review_id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "AI_Code_Review_Report.pdf";

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);

      toast.success("PDF Downloaded Successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Unable to download PDF.");
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center h-[70vh]">

          <ClipLoader
            color="#2563eb"
            size={70}
          />

          <h1 className="text-3xl font-bold mt-8">
            AI is Reviewing Your Code...
          </h1>

          <p className="text-gray-500 mt-3">
            Pylint + Bandit + Radon + Ollama
          </p>

        </div>
      </MainLayout>
    );
  }

  if (!review) {
    return (
      <MainLayout>
        <h2 className="text-center text-red-600 text-xl mt-10">
          Unable to load review.
        </h2>
      </MainLayout>
    );
  }

  return (
    <MainLayout>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >

        <h1 className="text-4xl font-bold mb-8">
          Code Review
        </h1>

        {/* File Card */}

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

          <h2 className="text-2xl font-bold">
            {review.filename}
          </h2>

          <div className="mt-5">

            <p className="text-gray-600">
              Overall Score
            </p>

            <span className="text-5xl font-bold text-green-600">
              {review.overall_score}/10
            </span>

          </div>

          <button
            onClick={handleDownload}
            className="mt-6 bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-lg shadow"
          >
            Download PDF Report
          </button>

        </div>

        {/* AI Review */}

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

          <h2 className="text-2xl font-bold mb-5">
            🤖 AI Review
          </h2>

          <pre className="bg-gray-50 border rounded-xl p-6 whitespace-pre-wrap leading-8 text-gray-800 overflow-auto">
            {review.ai_review}
          </pre>

        </div>

        {/* Pylint */}

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

          <h2 className="text-2xl font-bold mb-5">
            🧹 Pylint Report
          </h2>

          {review.pylint.length === 0 ? (

            <p className="text-green-600 font-semibold">
              ✅ No issues found.
            </p>

          ) : (

            review.pylint.map((issue, index) => (

              <div
                key={index}
                className="border-l-4 border-yellow-500 bg-yellow-50 rounded-lg p-4 shadow-sm mb-4"
              >

                <p>
                  <strong>Line:</strong> {issue.line}
                </p>

                <p>
                  <strong>Type:</strong> {issue.type}
                </p>

                <p>
                  <strong>Message:</strong> {issue.message}
                </p>

              </div>

            ))

          )}

        </div>

        {/* Bandit */}

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

          <h2 className="text-2xl font-bold mb-5">
            🔒 Bandit Security Report
          </h2>

          {review.bandit.length === 0 ? (

            <p className="text-green-600 font-semibold">
              ✅ No security issues found.
            </p>

          ) : (

            <pre className="bg-gray-50 border rounded-xl p-6 whitespace-pre-wrap overflow-auto">
              {JSON.stringify(review.bandit, null, 2)}
            </pre>

          )}

        </div>

        {/* Radon */}

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-2xl font-bold mb-5">
            📈 Radon Complexity
          </h2>

          {Object.keys(review.radon).length === 0 ? (

            <p className="text-green-600 font-semibold">
              ✅ No complexity issues found.
            </p>

          ) : (

            <pre className="bg-gray-50 border rounded-xl p-6 whitespace-pre-wrap overflow-auto">
              {JSON.stringify(review.radon, null, 2)}
            </pre>

          )}

        </div>

      </motion.div>

    </MainLayout>
  );
}

export default Review;