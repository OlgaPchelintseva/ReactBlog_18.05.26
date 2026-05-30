import { Link, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import ArticleDelete from "./ArticleDelete";
// http://localhost/news?search=react&category=frontend


const ARTICLES_DATA = [
    {id: 'future-of-js', 
     title: 'Статья 1',
     description: 'Описание статьи 1',
     authorId: 'system',
     authorName: 'Редакция',
     category: 'javascript'
    },
    {id: 'css-modules', 
     title: 'Статья 2',
     description: 'Описание статьи 2',
     authorId: 'system',
     authorName: 'Редакция',
     category: 'css'
    },
    {id: 'react-router-v6', 
     title: 'Статья 3',
     description: 'Описание статьи 3',
     authorId: 'system',
     authorName: 'Редакция',
     category: 'react'
    }
]

function NewsFeed (){
    const { currentUser } = useAuth();

    const [articles, setArticles] = useState([]);
    
    useEffect(() => {
        const savedArticles = localStorage.getItem('blog_articles');
        if (savedArticles){
            setArticles(JSON.parse(savedArticles));
        } else {
            localStorage.setItem('blog_articles', JSON.stringify(ARTICLES_DATA));
        }
    }, []);

    // useSearchParams - позволяет доставать параметры url
    const [searchParams, setSearchParams] = useSearchParams();
    // достаем текущее значение фильтра
    const searchQuery = searchParams.get('search') || '';
    const categoryQuery = searchParams.get('category') || '';
    
    // функция-обработчик изменения текста
    const handleSearchChange = (event) => { 
        const text = event.target.value;
        // URLSearchParams()- объект, который хранит параметры поискового запроса, создает копию нашего объекта
        const newParams = new URLSearchParams(searchParams);

        if (text){
            newParams.set('search', text); // устанавливает текст в URL
        } else {
            newParams.delete('search'); // если поле очистили
        }

        setSearchParams(newParams); // обновляем URL адрес
    }

    const handleCategoryChange = (event) => {
        const category = event.target.value;
        const newParams = new URLSearchParams(searchParams);
        if (category){
            newParams.set('category', category);
        } else {
            newParams.delete('category');
        }

        setSearchParams(newParams);
    }

    // фильтрация на основе полученных значений
    const filteredArticles = articles.filter((article) => {
        // в нижнем регистре, в описании или в названии //includes - должен включать
        const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || article.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = categoryQuery === '' || article.category === categoryQuery;
        return matchesSearch && matchesCategory;
    });

    const handleResetFilters = () => {
        setSearchParams({}); // передаем пустой объект, URL становится чистым, все параметры сброшены, вернется в /news
    }

    const updateArticlesList = () => {
        const savedArticles = localStorage.getItem('blog_articles');
        if (savedArticles){setArticles(JSON.parse(savedArticles));}
    };

    return (
        <>
            <h1>Лента свежих новостей</h1>
            {/* КНОПКА ДОБАВЛЕНИЯ, ЕСЛИ ПОЛЬЗОВАТЕЛЬ АВТОРИЗОВАН */}
            { currentUser && (
                <Link to="/dashboard/create-article">
                    + Создать статью
                </Link>
            )}
            {/* БЛОК ФИЛЬТРОВ И ПОИСКА*/}
            <div style={{
                display: 'flex',
                gap: '15px',
                alignItems: 'center'
            }}>
                {/* ПОЛЕ ПОИСКА ТЕКСТОВОЕ */}
                <div>
                    <label htmlFor="search-input">Поиск по тексту</label>
                    <input 
                        type="text" 
                        id="search-input"
                        value={searchQuery}
                        onInput={handleSearchChange} 
                    />
                </div>
                {/* ВЫПАДАЮЩИЙ СПИСОК КАТЕГОРИЙ*/}
                <div>
                    <label htmlFor="categoty-select">Категории</label>
                    <select 
                        id="category-select"
                        value={categoryQuery}
                        onChange={handleCategoryChange}
                    >
                        <option value="">Все категории</option>
                        <option value="javascript">Java Script</option>
                        <option value="css">CSS</option>
                        <option value="react">React</option>
                    </select>
                </div>
                {/* КНОПКА СБРОСА ПАРАМЕТРОВ  */}
                {(searchQuery || categoryQuery) && (
                    <button onClick={handleResetFilters}>Сбросить фильтры</button>
                )}
            </div>
            <div>
                {filteredArticles.length > 0 ? (
                    filteredArticles.map((article) => (
                        <article key={article.id}>
                            <span>{article.authorName}</span>
                            <h2>{article.title}</h2>
                            <h2>{article.description}</h2>
                            <span>{article.category.toUpperCase()} </span>
                            <Link to={`/news/${article.id}`}>Читать полностью...</Link>
                            { currentUser && currentUser.id === article.authorId && (
                                <>
                                    <Link to={`/dashboard/edit-article/${article.id}`}>
                                        Редактировать
                                    </Link>
                                    <ArticleDelete articleId={article.id} onArticleDeleted={updateArticlesList}/>
                                </>
                            )}
                            
                        </article>
                    ))
                ) : (
                    <p>По вашему запросу ничего не найдено.</p>
                )}


                {/* {ARTICLES_DATA.map((article) => (
                    <article key={article.id}>
                        <h2>{article.title}</h2>
                        <h2>{article.description}</h2>
                        <Link to={`/news/${article.id}`}>Читать полностьтю...</Link>
                    </article>
                ))}    -   будет выводить все, без фильтров*/}
            </div>
        </>
    );
};

export default NewsFeed;