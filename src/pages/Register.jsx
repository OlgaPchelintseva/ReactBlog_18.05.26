import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

function Register(){
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] =useState('');

    const { register } = useAuth();
    const navigate = useNavigate();
    // const location = useLocation();

    // проверяем, откуда пришел пользователь, если шел в кабинет - после авторизации вернем в кабинет
    // если сам авторизовался (зашел на логин), перенаправим на /news
    // const fromPage = location.state?.from?.pathname || '/news';  //? - указывает на возможное существование state и from
    
    // обработчик отправки формы, когда пользователь нажимает войти
    const handleSubmit = (e) => {
        e.preventDefault();
        setError(''); // сброс старых ошибок
        setSuccess(''); 
        if (!username.trim() || !password.trim()){
            setError('Все поля должны быть заполнены');
            return;
        }
        const result = register(username, password);

        if (result.success){
            setSuccess(result.message);
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } else {
            setError(result.message);
        }
    };
    return (
        <div style={{ maxWidth: '400px', margin: '50px auto'}}>
            <h2>Регистрация</h2>
            {error && <p style={{color: 'red'}}>{error}</p>}  {/*условный рендеринг*/} 
            {success && <p style={{color: 'green'}}>{success}</p>}

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Зарегистрироваться</button>
            </form>
        <p>Уже есть аккаунт? 
            <Link to='/login'>Войти</Link>
        </p>
        </div>
    );
};

export default Register;
