import './Inicio.scss'
import { useState } from 'react'
import { Link } from 'react-router';

export default function Inicio (){

    return (
        <div className='container-inicio'>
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
            <h1>André Guilherme de Oliveira Sjydlovski</h1>
            <h1>Informática A</h1>
        </div>
    );
}