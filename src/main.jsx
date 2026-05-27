import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

import BlogLayout from './layouts/BlogLayout';
import NewsFeed from './pages/NewsFeed';
import ArticlePage from './pages/ArticlePage';
import Dashboard from './pages/Dashboard'
import About from './pages/About';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Register from './pages/Register';
import ArticleForm from './pages/ArticleEdit';

import ProtectedRouter from './layouts/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';


createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <Router>
      <Routes>
        {/*ПРАВИЛО РЕДИРЕКТА: если пользователь заходит на главную страницу, просто на сайт ("/")
        http://localhost/ мы автоматически перенаправляем в ленту новостей /news
        replace - указывает, что страницу "/" - не нужно сохранять в истории переходов
        */}
        <Route path='/' element={<Navigate to="/news" replace />} />
        <Route path='/' element={<BlogLayout />} >
          <Route path='news' element={<NewsFeed />} />
          <Route path='about' element={<About />} />
          <Route path='news/:articleId' element={<ArticlePage />} /> {/* news/42  news/js-article*/}
          <Route path='login' element={<Login />} />
          <Route path='register' element={<Register />} />
          {/* ЗАЩИЩЕННЫЙ РОУТ КАБИНЕТА */}
          <Route path='dashboard' element={<ProtectedRouter><Dashboard /></ProtectedRouter>} >
            <Route path='profile' element={<Profile />} />      {/* /dachboard/profile */} 
            <Route path='settings' element={<Settings />} />  {/* /dachboard/settings */}
            <Route path='create-article' element={<ArticleForm />} />     {/* /dachboard/create-article */}
            <Route path='edit-article/:articleId' element={<ArticleForm />} />   {/* /dachboard/edit-article/:articleid */}
          </Route>
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>
    </Router>
  </AuthProvider>
);
