import { useState, useEffect } from 'react'
import api from './services/api'

import './App.css'

function App() {

  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  useEffect(() => {
    api.get('/people')
      .then(resposta => {
        const principais = [
          'Luke Skywalker',
          'Darth Vader',
          'Leia Organa',
          'Obi-Wan Kenobi',
          'Han Solo',
          'Chewbacca',
          'Yoda',
          'R2-D2'
        ];

        setPersonagens(
          resposta.data.filter(personagem =>
            principais.includes(personagem.name)
          )
        );

      })
      .catch(erro => {
        console.error(erro);
        setErro('Não foi possível carregar os personagens.');
      })
      .finally(() => {
        setCarregando(false);
      });
  }, []);

  return (
    <div className="container row mx-auto">
      <h1 className="text-center text-warning fw-bold mt-4 mb-4">Star Wars Explorer</h1>
      {carregando && (
        <p className="text-center text-white">
          Carregando personagens...
        </p>
      )}
      {erro && (
        <p className="alert alert-danger text-center">
          {erro}
        </p>
      )}
      {personagens.map(personagem => (
        <div className="card col-md-3" key={personagem.url}>
          <img
            src={`/personagens/${personagem.name.toLowerCase().replaceAll(' ', '-')}.png`}
            className="card-img-top"
            alt={personagem.name}
          />
          <div className="card-body">
            <h5 className="card-title">{personagem.name}</h5>
            <p>Altura: {personagem.height} cm</p>
            <p>Peso: {personagem.mass} kg</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App