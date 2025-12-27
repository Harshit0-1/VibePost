import React from 'react';

const GeneratorForm = ({ formData, handleChange, handleSubmit, loading }) => {
  return (
    <section className="generator-section animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Topic</label>
              <input
                type="text"
                name="topic"
                placeholder="Enter your topic..."
                value={formData.topic}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Goal</label>
              <select name="goal" value={formData.goal} onChange={handleChange}>
                <option value="educate">Educate</option>
                <option value="inform">Inform</option>
                <option value="entertain">Entertain</option>
                <option value="promote">Promote</option>
              </select>
            </div>
            <div className="form-group">
              <label>Audience</label>
              <input
                type="text"
                name="audience"
                value={formData.audience}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Tone</label>
              <input
                type="text"
                name="tone"
                value={formData.tone}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Brand Voice</label>
              <input
                type="text"
                name="brandVoice"
                value={formData.brandVoice}
                onChange={handleChange}
              />
            </div>
          </div>
          <button type="submit" className="primary full-width" disabled={loading}>
            {loading ? 'Generating...' : 'Start Generation'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default GeneratorForm;
