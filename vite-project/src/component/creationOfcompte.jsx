import { useState, useEffect } from "react";

export default function CreateAccount() {
  const [formState, setFormState] = useState(() => {
    try {
      const storedState = localStorage.getItem('formData');
      return storedState ? JSON.parse(storedState) : { nom: '', password: '' };
    } catch (error) {
      console.error('Failed to load state from localStorage', error);
      return { nom: '', password: '' };
    }
    
  });

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  useEffect(() => {
    try {
       localStorage.setItem('formData', JSON.stringify(formState));
    } catch (error) {
      console.error('Failed to save state to localStorage', error);
    }
  }, [formState]);

  
  const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log('Données du formulaire:', formState);
    console.log(`Nom: ${formState.nom}, Mot de passe: ${formState.password}`);
  };

  return (
    <form className='article' onSubmit={handleSubmit}>
      <div className='articleOfdiv'>
        <h2>create an account</h2>

        <input 
          type="text" 
          name="nom" 
          placeholder='place your name' 
          value={formState.nom} 
          onChange={handleChange}
        />

        <input 
          type="password"
          placeholder='password'
          name="password" 
          value={formState.password} 
          onChange={handleChange}
        />

        <button 
          type="submit" onChange={handleChange}
        >
          log in 
          
        </button>
      </div>
    </form>  
  );
}