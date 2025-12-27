import React from 'react';

const ResultDisplay = ({ result }) => {
  if (!result) return null;

  return (
    <section className="result-section animate-fade-in">
      <div className="result-header">
        <h2>Generated Content</h2>
      </div>
      
      <div className="content-card card">
        <div className="content-body" dangerouslySetInnerHTML={{ __html: result.editedContent.replace(/\n/g, '<br/>') }} />
      </div>

      <div className="seo-grid">
        <div className="card">
          <h3>SEO Optimization</h3>
          <div className="seo-item">
            <label>Meta Title</label>
            <p>{result.seoData.metaTitle}</p>
          </div>
          <div className="seo-item">
            <label>Meta Description</label>
            <p>{result.seoData.metaDescription}</p>
          </div>
          <div className="seo-item">
            <label>Keywords</label>
            <div className="tags">
              {result.seoData.keywords.map((k, i) => (
                <span key={i} className="tag">{k}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Visual Assets</h3>
          <div className="image-grid">
            {result.images.map((img, i) => (
              <img key={i} src={img.images} alt={img.tags} className="result-image" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultDisplay;
