import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { NewsContext } from '../contexts/NewsContext';
import { toast } from 'sonner';

const DEFAULT_FACEBOOK_PAGE_URL =
  import.meta.env.VITE_FACEBOOK_PAGE_URL || 'https://www.facebook.com/iwoland';

export const NewsProvider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [singleNews, setSingleNews] = useState(null);
  const [facebookPosts, setFacebookPosts] = useState([]);
  const [facebookPageUrl, setFacebookPageUrl] = useState(DEFAULT_FACEBOOK_PAGE_URL);
  const [loading, setLoading] = useState(false);
  const [singleNewsLoading, setSingleNewsLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(null);

  const baseUrl = import.meta.env.VITE_BASE_URL;

  const getAuthToken = () => localStorage.getItem('accessToken');

  const fetchNews = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${baseUrl}/news`);
      if (!response.ok) throw new Error('Failed to fetch news');

      const data = await response.json();
      setNews(data.news || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [baseUrl]);

  const createNews = useCallback(async (newArticle) => {
    try {
      setCreating(true);
      setError(null);

      const response = await fetch(`${baseUrl}/news`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${getAuthToken()}` },
        body: newArticle,
      });

      const created = await response.json();
      if (!response.ok) throw new Error(created.message || 'Failed to create news');

      if (created.status === 'success') {
        toast.success(created.message || 'News created successfully');
      }
      if (created.news) {
        setNews((prev) => [created.news, ...prev]);
      }
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to create news');
    } finally {
      setCreating(false);
    }
  }, [baseUrl]);

  const deleteNews = useCallback(async (id) => {
    try {
      setError(null);

      const response = await fetch(`${baseUrl}/news/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${getAuthToken()}`,
        },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to delete news');

      if (data.status === 'success') {
        toast.success(data.message || 'News deleted successfully');
      }

      setNews((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to delete news');
    }
  }, [baseUrl]);

  const getNewsById = useCallback(async (id) => {
    try {
      setSingleNewsLoading(true);
      setSingleNews(null);
      const res = await fetch(`${baseUrl}/news/${encodeURIComponent(id)}`);
      const data = await res.json();

      if (data.status === 'success') {
        setSingleNews(data.news);
      } else {
        setSingleNews(null);
      }
    } catch (err) {
      console.error('Error fetching single news:', err);
      setSingleNews(null);
    } finally {
      setSingleNewsLoading(false);
    }
  }, [baseUrl]);

  // Facebook Page URL (automatic live feed)
  const fetchFacebookPage = useCallback(async () => {
    try {
      const response = await fetch(`${baseUrl}/facebook/page`);
      if (!response.ok) return;
      const data = await response.json();
      if (data.status === 'success' && data.facebookPageUrl) {
        setFacebookPageUrl(data.facebookPageUrl);
      }
    } catch (err) {
      console.error('Failed to fetch Facebook page URL:', err);
    }
  }, [baseUrl]);

  const updateFacebookPage = useCallback(async (pageUrl) => {
    try {
      setError(null);
      const response = await fetch(`${baseUrl}/facebook/page`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getAuthToken()}`,
        },
        body: JSON.stringify({ facebookPageUrl: pageUrl }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update Facebook Page URL');
      }

      if (data.status === 'success') {
        setFacebookPageUrl(data.facebookPageUrl);
        toast.success(data.message || 'Facebook Page URL updated!');
        return true;
      }
      return false;
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to update Facebook Page URL');
      return false;
    }
  }, [baseUrl]);

  // Pinned / Featured individual Facebook Post Links
  const createFacebookLink = useCallback(async (payload) => {
    try {
      setError(null);

      const response = await fetch(`${baseUrl}/facebook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getAuthToken()}`,
        },
        body: JSON.stringify(payload),
      });

      const created = await response.json();
      if (!response.ok) {
        throw new Error(created.message || 'Failed to add Facebook post link');
      }

      if (created.status === 'success') {
        toast.success(created.message || 'Facebook post link added!');
        if (created.facebook) {
          setFacebookPosts((prev) => [created.facebook, ...prev]);
        }
        return true;
      }
      return false;
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to add Facebook post link');
      return false;
    }
  }, [baseUrl]);

  const fetchFacebookLink = useCallback(async () => {
    try {
      setError(null);

      const response = await fetch(`${baseUrl}/facebook`);
      if (!response.ok) throw new Error('Failed to fetch Facebook posts');

      const data = await response.json();
      setFacebookPosts(data.facebook || []);
    } catch (err) {
      console.error('Error fetching Facebook posts:', err);
    }
  }, [baseUrl]);

  const deleteFacebookLink = useCallback(async (id) => {
    try {
      setError(null);

      const response = await fetch(`${baseUrl}/facebook/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${getAuthToken()}`,
        },
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete Facebook post');
      }

      if (data.status === 'success') {
        toast.success(data.message || 'Facebook post deleted');
      }

      setFacebookPosts((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to delete Facebook post');
    }
  }, [baseUrl]);

  useEffect(() => {
    fetchNews();
    fetchFacebookPage();
    fetchFacebookLink();
  }, [fetchNews, fetchFacebookPage, fetchFacebookLink]);

  const value = useMemo(
    () => ({
      news,
      loading,
      creating,
      error,
      fetchNews,
      createNews,
      deleteNews,
      getNewsById,
      singleNews,
      singleNewsLoading,
      facebookPageUrl,
      fetchFacebookPage,
      updateFacebookPage,
      createFacebookLink,
      fetchFacebookLink,
      deleteFacebookLink,
      facebookPosts,
    }),
    [
      news,
      loading,
      creating,
      error,
      fetchNews,
      createNews,
      deleteNews,
      getNewsById,
      singleNews,
      singleNewsLoading,
      facebookPageUrl,
      fetchFacebookPage,
      updateFacebookPage,
      createFacebookLink,
      fetchFacebookLink,
      deleteFacebookLink,
      facebookPosts,
    ]
  );

  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>;
};
