import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaSignOutAlt, FaLock, FaUser, FaImage, FaGlobe, FaGithub, FaLink } from 'react-icons/fa';
import { Toaster, toast } from 'react-hot-toast';

const AdminPage = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Form Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [fullOverview, setFullOverview] = useState('');
  const [techTags, setTechTags] = useState('');
  const [imageBlob, setImageBlob] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  
  // Dynamic features list
  const [features, setFeatures] = useState([]);
  const [featureTitle, setFeatureTitle] = useState('');
  const [featureDesc, setFeatureDesc] = useState('');

  // Dynamic tech stack details
  const [archItems, setArchItems] = useState([]);
  const [archName, setArchName] = useState('');
  const [archDesc, setArchDesc] = useState('');

  // List of current custom projects
  const [customProjects, setCustomProjects] = useState([]);

  useEffect(() => {
    const authStatus = sessionStorage.getItem('isAdminAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      loadCustomProjects();
    }
  }, []);

  const loadCustomProjects = () => {
    try {
      const stored = localStorage.getItem('portfolio_custom_projects');
      if (stored) {
        setCustomProjects(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Failed to load custom projects', err);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'ajay_sharma' && password === 'Ajay@6232') {
      sessionStorage.setItem('isAdminAuthenticated', 'true');
      setIsAuthenticated(true);
      loadCustomProjects();
      toast.success('Successfully logged in!');
    } else {
      toast.error('Invalid Username or Password');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminAuthenticated');
    setIsAuthenticated(false);
    toast.success('Logged out successfully');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Image size must be less than 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBlob(reader.result);
        toast.success('Image loaded successfully');
      };
      reader.readAsDataURL(file);
    }
  };

  const addFeature = () => {
    if (!featureTitle || !featureDesc) {
      toast.error('Please fill both feature title and description');
      return;
    }
    setFeatures([...features, { title: featureTitle, desc: featureDesc }]);
    setFeatureTitle('');
    setFeatureDesc('');
    toast.success('Feature item added to template');
  };

  const removeFeature = (idx) => {
    setFeatures(features.filter((_, i) => i !== idx));
  };

  const addArchItem = () => {
    if (!archName || !archDesc) {
      toast.error('Please fill both layer name and description');
      return;
    }
    setArchItems([...archItems, { name: archName, desc: archDesc }]);
    setArchName('');
    setArchDesc('');
    toast.success('Architecture layer added to template');
  };

  const removeArchItem = (idx) => {
    setArchItems(archItems.filter((_, i) => i !== idx));
  };

  const handleAddProject = (e) => {
    e.preventDefault();

    if (!title || !category || !shortDesc || !fullOverview || !techTags) {
      toast.error('Please fill in all core fields (Title, Category, Descriptions, Tech Stack)');
      return;
    }

    const projectId = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    // Check if ID clashes with hardcoded ones
    if (projectId === 'banking-system' || projectId === 'weather-app') {
      toast.error('Project title matches a reserved system project. Please choose another title.');
      return;
    }

    const newProject = {
      id: projectId,
      title: title,
      category: category,
      image: imageBlob || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60', // fallback image
      description: shortDesc,
      fullOverview: fullOverview,
      tech: techTags.split(',').map(tag => tag.trim()).filter(tag => tag),
      features: features,
      techStack: archItems,
      github: githubUrl || 'https://github.com/ajaySharma2208',
      demo: demoUrl || '',
      link: `/projects/${projectId}`
    };

    const updatedProjects = [...customProjects, newProject];
    localStorage.setItem('portfolio_custom_projects', JSON.stringify(updatedProjects));
    setCustomProjects(updatedProjects);

    // Reset Form
    setTitle('');
    setCategory('');
    setShortDesc('');
    setFullOverview('');
    setTechTags('');
    setImageBlob('');
    setGithubUrl('');
    setDemoUrl('');
    setFeatures([]);
    setArchItems([]);

    toast.success('Project added successfully!');
  };

  const handleDeleteProject = (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      const updated = customProjects.filter(p => p.id !== projectId);
      localStorage.setItem('portfolio_custom_projects', JSON.stringify(updated));
      setCustomProjects(updated);
      toast.success('Project deleted successfully');
    }
  };

  return (
    <div className="min-h-screen bg-bg-dark text-white py-12 px-4 sm:px-6 lg:px-8">
      <Toaster position="top-right" />
      
      {!isAuthenticated ? (
        // Login Screen
        <div className="max-w-md mx-auto my-20">
          <div className="p-8 rounded-2xl bg-card-dark border border-white/5 hover:border-cyan-400/20 shadow-2xl transition-all duration-300">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold tracking-tight">
                Admin <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">Login</span>
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mt-3 rounded-full"></div>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Username</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                    <FaUser size={14} />
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="block w-full pl-10 pr-3 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 transition-colors text-sm"
                    placeholder="Enter username"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                    <FaLock size={14} />
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="block w-full pl-10 pr-3 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 transition-colors text-sm"
                    placeholder="Enter password"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-glow hover:shadow-cyan-500/15 cursor-pointer text-sm uppercase tracking-wider"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      ) : (
        // Dashboard
        <div className="max-w-6xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                Admin <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">Dashboard</span>
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Manage your portfolio projects dynamically.
              </p>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-950 border border-white/10 text-slate-300 font-bold py-2.5 px-5 rounded-xl transition-all hover:text-red-400"
            >
              <FaSignOutAlt size={16} />
              Logout
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-8 p-6 rounded-2xl bg-card-dark border border-white/5 space-y-6">
              <h2 className="text-xl font-bold text-slate-200 border-b border-white/5 pb-2">
                Add New Project
              </h2>

              <form onSubmit={handleAddProject} className="space-y-6">
                
                {/* Title & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Project Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                      className="block w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 text-sm"
                      placeholder="e.g. Portfolio Website"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Category / Type</label>
                    <input
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                      className="block w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 text-sm"
                      placeholder="e.g. MERN Stack Web App"
                    />
                  </div>
                </div>

                {/* Short Description */}
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Short Card Description</label>
                  <textarea
                    value={shortDesc}
                    onChange={(e) => setShortDesc(e.target.value)}
                    required
                    rows={2}
                    className="block w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 text-sm resize-none"
                    placeholder="Short description displayed on the homepage card (approx. 2 sentences)."
                  />
                </div>

                {/* Full Project Overview */}
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Full Project Overview</label>
                  <textarea
                    value={fullOverview}
                    onChange={(e) => setFullOverview(e.target.value)}
                    required
                    rows={4}
                    className="block w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 text-sm"
                    placeholder="Provide a comprehensive paragraph overview explaining the project design, problems solved, and details."
                  />
                </div>

                {/* Tech Stack Tags & Image */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Tech Stack Tags</label>
                    <input
                      type="text"
                      value={techTags}
                      onChange={(e) => setTechTags(e.target.value)}
                      required
                      className="block w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 text-sm"
                      placeholder="e.g. React.js, Tailwind CSS, Node.js"
                    />
                    <span className="text-[10px] text-slate-500">Comma-separated keywords.</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Project Image Mockup</label>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 bg-slate-900 border border-white/10 hover:border-cyan-400/30 px-4 py-2.5 rounded-xl cursor-pointer text-sm text-slate-300 transition-colors flex-grow">
                        <FaImage className="text-slate-400" />
                        <span>Upload File (Max 2MB)</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                      {imageBlob && (
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-cyan-400/40 flex-shrink-0">
                          <img src={imageBlob} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* URLs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                      <FaGithub size={12} /> GitHub Link
                    </label>
                    <input
                      type="url"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      className="block w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 text-sm"
                      placeholder="https://github.com/..."
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                      <FaGlobe size={12} /> Demo URL
                    </label>
                    <input
                      type="url"
                      value={demoUrl}
                      onChange={(e) => setDemoUrl(e.target.value)}
                      className="block w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-200 text-sm"
                      placeholder="https://... (Leave empty for alerts info)"
                    />
                  </div>
                </div>

                {/* Key Features Details Editor */}
                <div className="p-4 rounded-xl bg-slate-900 border border-white/5 space-y-4">
                  <h3 className="text-sm font-bold text-slate-300">
                    Step 1: Key Features list
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={featureTitle}
                      onChange={(e) => setFeatureTitle(e.target.value)}
                      className="px-3 py-2 bg-slate-950 border border-white/10 rounded-lg text-sm"
                      placeholder="Feature Title"
                    />
                    <input
                      type="text"
                      value={featureDesc}
                      onChange={(e) => setFeatureDesc(e.target.value)}
                      className="px-3 py-2 bg-slate-950 border border-white/10 rounded-lg text-sm"
                      placeholder="Feature Description"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={addFeature}
                    className="flex items-center gap-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-semibold py-1.5 px-4 rounded-lg text-xs transition-colors"
                  >
                    <FaPlus size={10} /> Add Feature Item
                  </button>

                  {features.length > 0 && (
                    <div className="space-y-2 mt-2 pt-2 border-t border-white/5 max-h-40 overflow-y-auto">
                      {features.map((feat, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded-lg border border-white/5 text-xs">
                          <div>
                            <span className="font-bold text-cyan-400">{feat.title}: </span>
                            <span className="text-slate-400">{feat.desc}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFeature(idx)}
                            className="text-red-400 hover:text-red-300 p-1"
                          >
                            <FaTrash size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Technical Architecture Layer Editor */}
                <div className="p-4 rounded-xl bg-slate-900 border border-white/5 space-y-4">
                  <h3 className="text-sm font-bold text-slate-300">
                    Step 2: Technical Architecture Layers
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={archName}
                      onChange={(e) => setArchName(e.target.value)}
                      className="px-3 py-2 bg-slate-950 border border-white/10 rounded-lg text-sm"
                      placeholder="Layer Name (e.g. MongoDB)"
                    />
                    <input
                      type="text"
                      value={archDesc}
                      onChange={(e) => setArchDesc(e.target.value)}
                      className="px-3 py-2 bg-slate-950 border border-white/10 rounded-lg text-sm"
                      placeholder="Explanation"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={addArchItem}
                    className="flex items-center gap-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-semibold py-1.5 px-4 rounded-lg text-xs transition-colors"
                  >
                    <FaPlus size={10} /> Add Layer Details
                  </button>

                  {archItems.length > 0 && (
                    <div className="space-y-2 mt-2 pt-2 border-t border-white/5 max-h-40 overflow-y-auto">
                      {archItems.map((arch, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded-lg border border-white/5 text-xs">
                          <div>
                            <span className="font-bold text-cyan-400">{arch.name}: </span>
                            <span className="text-slate-400">{arch.desc}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeArchItem(idx)}
                            className="text-red-400 hover:text-red-300 p-1"
                          >
                            <FaTrash size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-glow hover:shadow-cyan-500/15 cursor-pointer text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <FaPlus /> Add Project to Portfolio
                </button>

              </form>
            </div>

            {/* Right Column: Custom Projects List */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-card-dark border border-white/5 space-y-6">
              <h2 className="text-xl font-bold text-slate-200 border-b border-white/5 pb-2">
                Custom Projects
              </h2>

              {customProjects.length === 0 ? (
                <p className="text-slate-500 text-sm leading-relaxed">
                  No custom projects added yet. Use the form to add one.
                </p>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                  {customProjects.map((p) => (
                    <div key={p.id} className="p-4 rounded-xl bg-slate-900 border border-white/5 flex gap-3 items-center justify-between hover:border-cyan-400/20 transition-colors">
                      <div className="flex gap-3 items-center min-w-0">
                        <div className="w-12 h-12 rounded bg-slate-950 border border-white/5 overflow-hidden flex-shrink-0">
                          <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-bold text-slate-200 text-sm truncate">{p.title}</h3>
                          <p className="text-[10px] text-cyan-400 truncate">{p.category}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteProject(p.id)}
                        className="text-red-400 hover:text-red-300 p-2 border border-white/5 hover:border-red-400/20 bg-slate-950 hover:bg-red-500/5 rounded-lg transition-all"
                        title="Delete Project"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      )}
    </div>
  );
};

export default AdminPage;
