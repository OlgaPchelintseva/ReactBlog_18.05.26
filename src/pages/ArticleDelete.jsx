import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ArticleDelete({articleId, onArticleDeleted}){
    const { currentUser } = useAuth();
    const [error, setError] = useState('');
    const navigate = useNavigate();



    const handleDelete = () => {
        if (!window.confirm('Вы уверены, что хотите удалить эту статью?')){
            return;
        }
        const articles = JSON.parse(localStorage.getItem('blog_articles') || '[]');
        const articleIndex = articles.findIndex(a => a.id === articleId);
        if (articleIndex === -1){
            setError('Статья не найдена');
            return;
        }

        const deleteArticle = articles[articleIndex];

        if (!currentUser || deleteArticle.authorId !== currentUser.id){
            alert('ВЫ МОЖЕТЕ УДАЛИТЬ ТОЛЬКО СВОЮ СТАТЬЮ');
            navigate('/news');
            return;
        }
        
        articles.splice(articleIndex, 1);
        localStorage.setItem('blog_articles', JSON.stringify(articles));
        if (onArticleDeleted){onArticleDeleted()}
    }
    
    return(
        <>
            <button onClick={handleDelete}>🗑️</button>
        </>
    )
};

export default ArticleDelete;