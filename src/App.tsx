import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useBookmarks, useTheme } from './hooks/useAppState';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/InfoPages';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

  return (
    <BrowserRouter>
      <Layout isDark={isDark} onToggleTheme={toggleTheme}>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage isBookmarked={isBookmarked} onToggleBookmark={toggleBookmark} />
            }
          />
          <Route
            path="/tools"
            element={
              <AllToolsPage
                bookmarks={bookmarks}
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route
            path="/tools/:slug"
            element={
              <ToolDetailPage isBookmarked={isBookmarked} onToggleBookmark={toggleBookmark} />
            }
          />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route
            path="/categories/:slug"
            element={
              <CategoryDetailPage isBookmarked={isBookmarked} onToggleBookmark={toggleBookmark} />
            }
          />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
