import { useState } from 'react';
import { celsiusToFahrenheit, fahrenheitToCelsius } from './utils/temperature.js';

export default function App() {
  const [temperature, setTemperature] = useState('0');
  const [direction, setDirection] = useState('c-to-f');

  const fromCelsius = direction === 'c-to-f';
  const inputUnit = fromCelsius ? '°C' : '°F';
  const outputUnit = fromCelsius ? '°F' : '°C';
  const value = Number(temperature);
  const converted = fromCelsius
    ? celsiusToFahrenheit(value)
    : fahrenheitToCelsius(value);
  const isValid = temperature.trim() !== '' && Number.isFinite(converted);
  const result = isValid
    ? `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }).format(converted)} ${outputUnit}`
    : '—';

  return (
    <main className="page">
      <header className="intro">
        <p className="eyebrow">THERMO / 01</p>
        <h1>Convertisseur de températures</h1>
        <p>Convertis instantanément des degrés Celsius en Fahrenheit et inversement.</p>
      </header>

      <section className="converter" aria-label="Conversion">
        <label htmlFor="direction">Sens de conversion</label>
        <select id="direction" value={direction} onChange={(event) => setDirection(event.target.value)}>
          <option value="c-to-f">Celsius vers Fahrenheit</option>
          <option value="f-to-c">Fahrenheit vers Celsius</option>
        </select>

        <label htmlFor="temperature">Température ({inputUnit})</label>
        <div className="input-wrap">
          <input id="temperature" type="number" step="any" value={temperature}
            onChange={(event) => setTemperature(event.target.value)} />
          <span aria-hidden="true">{inputUnit}</span>
        </div>

        <div className="result">
          <span>Résultat</span>
          <output aria-label="Résultat de la conversion" htmlFor="temperature direction" aria-live="polite">{result}</output>
          <p>{fromCelsius ? '°F = °C × 9/5 + 32' : '°C = (°F − 32) × 5/9'}</p>
        </div>
      </section>

      <aside className="reference" aria-label="Repères de température">
        <h2>Quelques repères</h2>
        <dl>
          <div><dt>Gel de l’eau</dt><dd>0 °C / 32 °F</dd></div>
          <div><dt>Température ambiante</dt><dd>20 °C / 68 °F</dd></div>
          <div><dt>Ébullition de l’eau*</dt><dd>100 °C / 212 °F</dd></div>
        </dl>
        <p>* À pression atmosphérique normale.</p>
      </aside>
      <footer>Projet de découverte du CI/CD · React &amp; GitLab Pages</footer>
    </main>
  );
}
