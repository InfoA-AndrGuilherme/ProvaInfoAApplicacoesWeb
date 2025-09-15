import './Dividir.scss';
import { useState } from 'react';
import { Link } from 'react-router';

export default function Dividir() {

    const [num1, setNum1] = useState(0)
    const [num2, setNum2] = useState(0)
    const [resultado, setResultado] = useState(0)

    function Calcular (){
        let resultado = num1 / num2;
        setResultado(resultado)
    }

    return (
        <div className='container-dividir'>
            <div className='navegacao'>
                <Link to={'/'}>
                <h2>Inicio</h2>
                </Link>
                <Link to={'/multiplicar'}>
                <h2>Multiplicar</h2>
                </Link>
                <Link to={'/dividir'}>
                <h2>Dividir</h2>
                </Link>
            </div>
            <h1 className='titulo'>Exercício B - Divisão</h1>
            <div className='dividir'>
            <p className='texto'>Informe os valores nos campos abaixo para calcular a divisão deles</p>
            <div className='calculo'>
            <label>Número 01:</label>
            <input value={num1} onChange={(e) => setNum1(e.target.value)}/>
            <label>Número 02:</label>
            <input value={num2} onChange={(e) => setNum2(e.target.value)}/>
            <button className='bt-calcular' onClick={Calcular}>Calcular</button>
            </div>
            <h1>Resultado: {resultado}</h1>
            </div>
        </div>
    );
}