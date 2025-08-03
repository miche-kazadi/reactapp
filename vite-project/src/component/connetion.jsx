import { useState, useEffect } from "react";

export default function Connection() {
  const [loginState, setLoginState] = useState({
    nom: '',
    password: '',
  });

  const [storUser, setStorUser] = useState(null);

  const [loginMessage, setLoginMessage] = useState('');

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('formData');
      if (storedData) {
        setStorUser(JSON.parse(storedData));
      }
    } catch (error) {
      console.error('Failed to load user data from localStorage', error);
      setLoginMessage('Erreur: could not read user data.');
    }
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginState(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (storUser && loginState.nom === storUser.nom && loginState.password === storUser.password) {
      setLoginMessage('Welcome back!');
    } else {
      setLoginMessage('Error: Invalid username or password.');
    }
  };

  return (
    <form className='article' onSubmit={handleSubmit}>
      <div className='articleOfdiv'>
        <h2>log in</h2>
        
        <input 
          type="text" 
          name="nom" 
          placeholder='place your name' 
          value={loginState.nom}
          onChange={handleChange}
          className='input'
        />
        
        <input 
          type="password" 
          name="password" 
          placeholder='password' 
          value={loginState.password}
          onChange={handleChange}
        />
        
        <button type="submit"> {}
          log in 
        </button>
      </div>
    </form>  
  );
}
