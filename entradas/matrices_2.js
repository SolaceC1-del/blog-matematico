contenidoEntrada = `
<style>
    .ec { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 10px 0; overflow-x: auto; }
    .matriz { border-collapse: separate; border-spacing: 0; border-left: 2px solid #222; border-right: 2px solid #222; border-radius: 12px; }
    .matriz td { padding: 3px 9px; text-align: center; }
    .matriz td.barra { border-left: 1px solid #222; }
</style>
<section>
<h2>Matrices II: Determinantes</h2>
<p>El determinante es un número que se calcula a partir de una matriz cuadrada. Se escribe |A|.
Si |A| = 0, la matriz no tiene inversa.</p>

<h3>1. Determinante de 2 × 2</h3>
<p>Diagonal principal menos la otra diagonal: ad − bc.</p>
<div class="ec"><span>A =</span> <table class="matriz"><tr><td>3</td><td>8</td></tr><tr><td>4</td><td>6</td></tr></table></div>
<p>|A| = 3 · 6 − 8 · 4 = 18 − 32 = −14</p>

<h3>2. Determinante de 3 × 3 (Sarrus)</h3>
<p>Copio las dos primeras columnas a la derecha. Sumo las tres diagonales que bajan y resto las tres que suben.</p>
<div class="ec"><span>M =</span> <table class="matriz"><tr><td>2</td><td>1</td><td>3</td></tr><tr><td>1</td><td>0</td><td>2</td></tr><tr><td>4</td><td>1</td><td>1</td></tr></table> <span>con columnas copiadas:</span> <table class="matriz"><tr><td>2</td><td>1</td><td>3</td><td class="barra">2</td><td>1</td></tr><tr><td>1</td><td>0</td><td>2</td><td class="barra">1</td><td>0</td></tr><tr><td>4</td><td>1</td><td>1</td><td class="barra">4</td><td>1</td></tr></table></div>
<ul>
<li>Diagonales que bajan: 2·0·1 + 1·2·4 + 3·1·1 = 0 + 8 + 3 = 11</li>
<li>Diagonales que suben: 4·0·3 + 1·2·2 + 1·1·1 = 0 + 4 + 1 = 5</li>
<li>|M| = 11 − 5 = 6</li>
</ul>
<p><b>Ojo:</b> Sarrus solo sirve para 3 × 3.</p>

<h3>3. Cofactores (n × n)</h3>
<p>El menor M<sub>ij</sub> es el determinante que queda al quitar el renglón i y la columna j.
El cofactor es C<sub>ij</sub> = (−1)<sup>i+j</sup> · M<sub>ij</sub>. El determinante es la suma de cada
elemento de un renglón (o columna) por su cofactor.</p>
<p><b>Ejemplo:</b> la misma M, por el primer renglón:</p>
<ul>
<li>2 · (0·1 − 2·1) = −4</li>
<li>−1 · (1·1 − 2·4) = 7</li>
<li>3 · (1·1 − 0·4) = 3</li>
<li>|M| = −4 + 7 + 3 = 6, igual que con Sarrus ✔</li>
</ul>
<p><b>Ejemplo 4 × 4:</b></p>
<div class="ec"><span>Q =</span> <table class="matriz"><tr><td>1</td><td>0</td><td>2</td><td>0</td></tr><tr><td>2</td><td>1</td><td>3</td><td>3</td></tr><tr><td>1</td><td>0</td><td>0</td><td>2</td></tr><tr><td>4</td><td>0</td><td>1</td><td>1</td></tr></table></div>
<p>Conviene elegir el renglón o columna con más ceros. La columna 2 solo tiene un 1 en el renglón 2,
con signo (−1)<sup>2+2</sup> = +1. Quito ese renglón y esa columna:</p>
<div class="ec"><span>|Q| = 1 ·</span> <span>determinante de</span> <table class="matriz"><tr><td>1</td><td>2</td><td>0</td></tr><tr><td>1</td><td>0</td><td>2</td></tr><tr><td>4</td><td>1</td><td>1</td></tr></table></div>
<p>|Q| = 1·(0 − 2) − 2·(1 − 8) + 0 = −2 + 14 = 12</p>
</section>`;