import { series } from './data.js';
import { Serie } from './serie.js';

const seriesTbody: HTMLElement = document.getElementById('series-body')!;
const promedioEl: HTMLElement = document.getElementById('promedio-temporadas')!;
const cardEl: HTMLElement = document.getElementById('serie-card')!;

function renderSeriesInTable(series: Serie[]): void {

    series.forEach((serie) => {
        let trElement = document.createElement("tr");

        trElement.style.cursor = "pointer";
        trElement.innerHTML = `
      <td class="font-weight-bold">${serie.id}</td>
      <td><a href="${serie.webpage}" target="_blank">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>`;

        trElement.addEventListener("click", () => {
            mostrarTarjetaDeSerie(serie);
        });
    seriesTbody.appendChild(trElement);
  });
}


function mostrarPromedioTemporadas(series: Serie[]): void {
    let totalTemporadas = 0;
    
    series.forEach((serie) => totalTemporadas += serie.seasons);
    
    let promedio = totalTemporadas / series.length;
    
    promedioEl.innerHTML = `Seasons average: ${Math.round(promedio)}`;
}


function mostrarTarjetaDeSerie(serie: Serie): void {
    cardEl.innerHTML = `
        <div class="card" style="width: 18rem;">
            <img src="${serie.poster}" class="card-img-top" alt="Poster de ${serie.name}">
            <div class="card-body">
                <h5 class="card-title">${serie.name}</h5>
                <p class="card-text">${serie.description}</p>
                <a href="${serie.webpage}" target="_blank">${serie.webpage}</a>
            </div>
        </div>
    `;
}

renderSeriesInTable(series);
mostrarPromedioTemporadas(series);