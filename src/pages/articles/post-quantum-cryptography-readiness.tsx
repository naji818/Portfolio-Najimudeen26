import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";

const PostQuantum = () => {
  const navigate = useNavigate();
  const pdfUrl = "/Post-Quantum Cryptography Readiness.pdf";

  const handleBackToArticles = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate("/");
    // delay to allow route rendering
    setTimeout(() => {
      const el = document.getElementById("articles");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return (
    <main className="section-container py-12">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <a
          href="/#articles"
          onClick={handleBackToArticles}
          className="inline-flex items-center gap-2 text-sm btn-secondary"
          aria-label="Back to articles"
          title="Back to articles"
        >
          Back to articles
        </a>
      </div>

      <h1 className="text-3xl font-bold mb-3">Post-Quantum Cryptography Readiness</h1>
      <p className="text-muted-foreground mb-6">Preparing enterprise systems for the quantum computing era and its implications for encryption.</p>

      <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 mb-4">
        <Download className="w-4 h-4" /> Open Original PDF
      </a>

      <div className="bg-card rounded-md overflow-hidden" style={{ height: 800 }}>
        <iframe
          src={pdfUrl}
          title="Post-Quantum Cryptography Readiness PDF"
          className="w-full h-full"
          aria-label="Embedded PDF: Post-Quantum Cryptography Readiness"
        />
      </div>
    </main>
  );
};

export default PostQuantum;
