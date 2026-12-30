import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './css/Admin.css';
import { useNews } from '../hooks/useNews';
import { toast } from 'sonner';

const buildPagePreviewUrl = (pageUrl) => {
  const params = new URLSearchParams({
    href: pageUrl,
    tabs: 'timeline',
    width: '340',
    height: '440',
    small_header: 'false',
    adapt_container_width: 'true',
    hide_cover: 'false',
    show_facepile: 'true',
  });
  return `https://www.facebook.com/plugins/page.php?${params.toString()}`;
};

const buildPostPreviewUrl = (postUrl) => {
  const params = new URLSearchParams({
    href: postUrl,
    show_text: 'true',
    width: '320',
  });
  return `https://www.facebook.com/plugins/post.php?${params.toString()}`;
};

const Admin = () => {
  const [events, setEvents] = useState([]);
  const [imagePreviews, setImagePreviews] = useState({});
  const [expandedRows, setExpandedRows] = useState({});
  const [facebookLink, setFacebookLink] = useState('');
  const [pageUrlInput, setPageUrlInput] = useState('');
  const [savingPageUrl, setSavingPageUrl] = useState(false);
  const [activeTab, setActiveTab] = useState('events');

  // Gallery state
  const [galleryData, setGalleryData] = useState({
    title: '',
    gallery: null,
  });
  const [galleryLoading, setGalleryLoading] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [imageGalleryPreviews, setImageGalleryPreviews] = useState(null);

  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    description: '',
    mainImage: null,
    image1: null,
    image2: null,
    image3: null,
  });

  const {
    createNews,
    fetchNews,
    deleteNews,
    loading,
    creating,
    news,
    facebookPageUrl,
    fetchFacebookPage,
    updateFacebookPage,
    createFacebookLink,
    fetchFacebookLink,
    deleteFacebookLink,
    facebookPosts,
  } = useNews();

  const baseUrl = import.meta.env.VITE_BASE_URL;

  const fetchGalleryImages = async () => {
    try {
      const res = await fetch(`${baseUrl}/gallery`);
      if (!res.ok) throw new Error('Failed to load gallery images');
      const data = await res.json();
      if (data.status === 'success') {
        setGalleryImages(data.gallery || []);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNews();
    fetchFacebookPage();
    fetchFacebookLink();
    fetchGalleryImages();
  }, []);

  useEffect(() => {
    setEvents(news);
  }, [news]);

  useEffect(() => {
    if (facebookPageUrl) {
      setPageUrlInput(facebookPageUrl);
    }
  }, [facebookPageUrl]);

  const handleChange = (e) => {
    setNewEvent({ ...newEvent, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (file) {
      setNewEvent((prev) => ({ ...prev, [name]: file }));
      setImagePreviews((prev) => ({ ...prev, [name]: URL.createObjectURL(file) }));
    }
  };

  const addEvent = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', newEvent.title);
    formData.append('date', newEvent.date);
    formData.append('description', newEvent.description);
    if (newEvent.mainImage) formData.append('mainImage', newEvent.mainImage);
    if (newEvent.image1) formData.append('image1', newEvent.image1);
    if (newEvent.image2) formData.append('image2', newEvent.image2);
    if (newEvent.image3) formData.append('image3', newEvent.image3);

    await createNews(formData);
    setNewEvent({
      title: '',
      date: '',
      description: '',
      mainImage: null,
      image1: null,
      image2: null,
      image3: null,
    });
    setImagePreviews({});
    fetchNews();
  };

  const removeEvent = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      await deleteNews(id);
      fetchNews();
    }
  };

  const toggleExpand = (id, field) => {
    setExpandedRows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: !prev[id]?.[field],
      },
    }));
  };

  const truncate = (text, length) => {
    if (!text) return '';
    return text.length > length ? text.slice(0, length) + '...' : text;
  };

  // Automatic Facebook Page Feed handler
  const saveFacebookPageUrl = async (e) => {
    e.preventDefault();
    if (!pageUrlInput.trim()) return;
    setSavingPageUrl(true);
    await updateFacebookPage(pageUrlInput.trim());
    setSavingPageUrl(false);
  };

  // Optional Pinned Facebook Post handler
  const addFacebookPost = async (e) => {
    e.preventDefault();
    if (!facebookLink.trim()) return;

    const ok = await createFacebookLink({ facebookLink: facebookLink.trim() });
    if (ok) {
      setFacebookLink('');
      fetchFacebookLink();
    }
  };

  const removeFacebookPost = async (id) => {
    if (window.confirm('Are you sure you want to delete this Facebook post?')) {
      await deleteFacebookLink(id);
      fetchFacebookLink();
    }
  };

  // Gallery Images handlers
  const handleGalleryImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setGalleryData((prev) => ({ ...prev, gallery: file }));
    setImageGalleryPreviews(URL.createObjectURL(file));
  };

  const addGalleryImage = async (e) => {
    e.preventDefault();

    if (!galleryData.title || !galleryData.gallery) {
      toast.error('Gallery title and image are required');
      return;
    }

    const formData = new FormData();
    formData.append('title', galleryData.title);
    formData.append('gallery', galleryData.gallery);

    try {
      setGalleryLoading(true);
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${baseUrl}/gallery`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to create Gallery Image');

      const created = await response.json();
      if (created.status === 'success') {
        toast.success('Gallery image uploaded successfully');
        fetchGalleryImages();
        setGalleryData({ title: '', gallery: null });
        setImageGalleryPreviews(null);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to upload gallery image');
    } finally {
      setGalleryLoading(false);
    }
  };

  const removeGalleryImage = async (id) => {
    if (window.confirm('Are you sure you want to delete this gallery image?')) {
      try {
        const token = localStorage.getItem('accessToken');
        const res = await fetch(`${baseUrl}/gallery/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error('Failed to delete gallery image');
        const deleted = await res.json();
        if (deleted.status === 'success') {
          toast.success(deleted.message || 'Gallery image deleted');
        }
        fetchGalleryImages();
      } catch (error) {
        console.error(error);
        toast.error('Failed to delete gallery image');
      }
    }
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <div className="admin-header-top">
          <div>
            <span className="admin-eyebrow">Iwoland Official Portal</span>
            <h1>Admin Dashboard</h1>
          </div>
          <Link to="/" className="view-site-btn">
            &larr; View Website
          </Link>
        </div>

        <nav className="admin-nav">
          <button
            type="button"
            className={activeTab === 'events' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveTab('events')}
          >
            News &amp; Events
          </button>
          <button
            type="button"
            className={activeTab === 'facebook' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveTab('facebook')}
          >
            Facebook Feed
          </button>
          <button
            type="button"
            className={activeTab === 'gallery' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveTab('gallery')}
          >
            Gallery Images
          </button>
        </nav>
      </header>

      {activeTab === 'events' && (
        <>
          <section className="form-section">
            <h2>Publish News / Event</h2>
            <form onSubmit={addEvent} className="event-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="title">Title *</label>
                  <input
                    required
                    type="text"
                    id="title"
                    name="title"
                    placeholder="Event or news headline"
                    value={newEvent.title}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="date">Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={newEvent.date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Write the full story or announcement..."
                  value={newEvent.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="mainImage">Main Image *</label>
                  <input
                    id="mainImage"
                    name="mainImage"
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="image1">Extra Image 1</label>
                  <input id="image1" name="image1" type="file" accept="image/*" onChange={handleImage} />
                </div>
                <div className="form-group">
                  <label htmlFor="image2">Extra Image 2</label>
                  <input id="image2" name="image2" type="file" accept="image/*" onChange={handleImage} />
                </div>
                <div className="form-group">
                  <label htmlFor="image3">Extra Image 3</label>
                  <input id="image3" name="image3" type="file" accept="image/*" onChange={handleImage} />
                </div>
              </div>

              <div className="preview-row">
                {imagePreviews.mainImage && (
                  <div className="preview-container">
                    <img loading="lazy" src={imagePreviews.mainImage} alt="mainImage" className="preview" />
                    <span>Main</span>
                  </div>
                )}
                {imagePreviews.image1 && (
                  <div className="preview-container">
                    <img loading="lazy" src={imagePreviews.image1} alt="image1" className="preview" />
                    <span>Image 1</span>
                  </div>
                )}
                {imagePreviews.image2 && (
                  <div className="preview-container">
                    <img loading="lazy" src={imagePreviews.image2} alt="image2" className="preview" />
                    <span>Image 2</span>
                  </div>
                )}
                {imagePreviews.image3 && (
                  <div className="preview-container">
                    <img loading="lazy" src={imagePreviews.image3} alt="image3" className="preview" />
                    <span>Image 3</span>
                  </div>
                )}
              </div>

              <button disabled={creating} type="submit" className="submit-btn">
                {creating ? 'Publishing...' : 'Publish News / Event'}
              </button>
            </form>
          </section>

          <section className="events-section">
            <h2>Manage Published News ({events.length})</h2>
            {loading ? (
              <div className="loading">Loading events...</div>
            ) : events.length === 0 ? (
              <div className="no-data">No events found. Add your first event above.</div>
            ) : (
              <div className="events-table-container">
                <table className="events-table">
                  <thead>
                    <tr>
                      <th>Main Image</th>
                      <th>Title</th>
                      <th>Date</th>
                      <th>Description</th>
                      <th>Extra Images</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.slice(0, 20).map((ev) => (
                      <tr key={ev._id}>
                        <td>
                          <img loading="lazy" src={ev.mainImage} alt={ev.title} className="thumb" />
                        </td>
                        <td>
                          {expandedRows[ev._id]?.title ? ev.title : truncate(ev.title, 30)}
                          {ev?.title && ev.title.length > 30 && (
                            <span
                              className="read-more"
                              onClick={() => toggleExpand(ev._id, 'title')}
                            >
                              {expandedRows[ev._id]?.title ? ' Show less' : ' Show more'}
                            </span>
                          )}
                        </td>
                        <td>{new Date(ev.date).toLocaleDateString()}</td>
                        <td>
                          {expandedRows[ev._id]?.description
                            ? ev.description
                            : truncate(ev.description, 60)}
                          {ev?.description && ev.description.length > 60 && (
                            <span
                              className="read-more"
                              onClick={() => toggleExpand(ev._id, 'description')}
                            >
                              {expandedRows[ev._id]?.description ? ' Show less' : ' Show more'}
                            </span>
                          )}
                        </td>
                        <td className="extra-images">
                          {ev.image1 && <img loading="lazy" src={ev.image1} alt={ev.title} className="thumb" />}
                          {ev.image2 && <img loading="lazy" src={ev.image2} alt={ev.title} className="thumb" />}
                          {ev.image3 && <img loading="lazy" src={ev.image3} alt={ev.title} className="thumb" />}
                        </td>
                        <td>
                          <button type="button" onClick={() => removeEvent(ev._id)} className="delete-btn">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      {activeTab === 'facebook' && (
        <>
          <section className="facebook-section">
            <h2>Automatic Facebook Page Feed</h2>
            <p className="admin-helper-text">
              Connect your public Facebook Page URL below. Every new post published on that Facebook
              Page will appear automatically in the website sidebar — no manual copying needed.
            </p>

            <div className="fb-page-config-grid">
              <form onSubmit={saveFacebookPageUrl} className="facebook-form">
                <div className="form-group">
                  <label htmlFor="facebookPageUrl">Official Facebook Page URL *</label>
                  <input
                    type="url"
                    id="facebookPageUrl"
                    value={pageUrlInput}
                    onChange={(e) => setPageUrlInput(e.target.value)}
                    placeholder="https://www.facebook.com/YourPageName"
                    required
                  />
                </div>
                <button disabled={savingPageUrl} type="submit" className="submit-btn">
                  {savingPageUrl ? 'Saving...' : 'Save Facebook Page URL'}
                </button>
              </form>

              <div className="fb-live-preview-box">
                <span className="preview-label">Live Sidebar Preview</span>
                <iframe
                  key={facebookPageUrl}
                  title="Facebook Page Feed Preview"
                  src={buildPagePreviewUrl(facebookPageUrl || 'https://www.facebook.com/iwoland')}
                  width="340"
                  height="440"
                  style={{ border: 'none', overflow: 'hidden', maxWidth: '100%' }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          <section className="facebook-section">
            <h2>Pinned Individual Facebook Posts (Optional)</h2>
            <p className="admin-helper-text">
              Want to highlight specific posts below the automatic page feed? Paste individual
              public Facebook post URLs here.
            </p>

            <form onSubmit={addFacebookPost} className="facebook-form">
              <div className="form-group">
                <label htmlFor="facebookLink">Facebook Post URL</label>
                <input
                  type="url"
                  id="facebookLink"
                  value={facebookLink}
                  onChange={(e) => setFacebookLink(e.target.value)}
                  placeholder="https://www.facebook.com/YourPageName/posts/..."
                  required
                />
              </div>
              <button type="submit" className="submit-btn">
                Add Featured Post
              </button>
            </form>

            <div className="facebook-posts-grid">
              {facebookPosts.length === 0 ? (
                <div className="no-data">No pinned Facebook posts added yet.</div>
              ) : (
                facebookPosts.map((post) => (
                  <div key={post._id} className="facebook-post-card">
                    <div className="fb-post-container">
                      <iframe
                        title={`Facebook Post ${post._id}`}
                        src={buildPostPreviewUrl(post.facebookLink)}
                        width="320"
                        height="360"
                        style={{ border: 'none', overflow: 'hidden', maxWidth: '100%' }}
                        scrolling="no"
                        frameBorder="0"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFacebookPost(post._id)}
                      className="delete-btn"
                    >
                      Delete Post
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}

      {activeTab === 'gallery' && (
        <section className="facebook-section">
          <h2>Add New Gallery Image</h2>

          <form onSubmit={addGalleryImage} className="facebook-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="galleryTitle">Gallery Title *</label>
                <input
                  type="text"
                  name="title"
                  id="galleryTitle"
                  placeholder="Describe this photo"
                  value={galleryData.title}
                  onChange={(e) =>
                    setGalleryData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="gallery">Upload Gallery Image *</label>
                <input
                  type="file"
                  accept="image/*"
                  id="gallery"
                  name="gallery"
                  onChange={handleGalleryImage}
                  required
                />
              </div>
            </div>

            {imageGalleryPreviews && (
              <div className="preview-row">
                <div className="preview-container">
                  <img src={imageGalleryPreviews} alt="Uploaded preview" className="preview" />
                  <span>Preview</span>
                </div>
              </div>
            )}

            <button disabled={galleryLoading} type="submit" className="submit-btn">
              {galleryLoading ? 'Uploading...' : 'Add Gallery Image'}
            </button>
          </form>

          <h2 style={{ marginTop: '36px' }}>Manage Gallery Images ({galleryImages.length})</h2>
          <div className="facebook-posts-grid">
            {galleryImages.length === 0 ? (
              <div className="no-data">No gallery images uploaded yet.</div>
            ) : (
              galleryImages.map((post) => (
                <div key={post._id} className="facebook-post-card">
                  <div className="fb-post-container gallery-admin-card">
                    <img src={post.gallery} alt={post.title} className="gallery-admin-img" />
                    <div className="gallery-admin-title">{post.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(post._id)}
                    className="delete-btn"
                  >
                    Delete Image
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default Admin;
