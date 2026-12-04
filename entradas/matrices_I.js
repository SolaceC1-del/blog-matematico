contenidoEntrada = `
<style>
    .ec { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 10px 0; overflow-x: auto; }
    .matriz { border-collapse: separate; border-spacing: 0; border-left: 2px solid #222; border-right: 2px solid #222; border-radius: 12px; }
    .matriz td { padding: 3px 9px; text-align: center; }
    .matriz td.barra { border-left: 1px solid #222; }
</style>
<section>
<h2>Matrices I</h2>
<h3>1. Definición</h3>
<p>Una matriz es un arreglo rectangular de números acomodados en renglones y columnas.
Su orden es m × n (m renglones, n columnas). El elemento a<sub>ij</sub> está en el renglón i y la columna j.</p>
<div class="ec"><span>M =</span> <table class="matriz"><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></table> <span>es de orden 2 × 3 y a<sub>23</sub> = 6</span></div>

<h3>2. Tipos de matrices</h3>
<table class="tabla" border="1" cellpadding="6">
<tr><th>Tipo</th><th>Cómo reconocerla</th><th>Ejemplo</th></tr>
<tr><td>Renglón</td><td>Un solo renglón</td><td><table class="matriz"><tr><td>1</td><td>2</td><td>3</td></tr></table></td></tr>
<tr><td>Columna</td><td>Una sola columna</td><td><table class="matriz"><tr><td>1</td></tr><tr><td>2</td></tr></table></td></tr>
<tr><td>Rectangular</td><td>m distinto de n</td><td><table class="matriz"><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></table></td></tr>
<tr><td>Cuadrada</td><td>m igual a n</td><td><table class="matriz"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table></td></tr>
<tr><td>Nula</td><td>Todos son 0</td><td><table class="matriz"><tr><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td></tr></table></td></tr>
<tr><td>Diagonal</td><td>Cuadrada con ceros fuera de la diagonal</td><td><table class="matriz"><tr><td>5</td><td>0</td></tr><tr><td>0</td><td>2</td></tr></table></td></tr>
<tr><td>Identidad (I)</td><td>Diagonal con puros 1</td><td><table class="matriz"><tr><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td></tr></table></td></tr>
<tr><td>Triangular superior</td><td>Cuadrada con ceros debajo de la diagonal</td><td><table class="matriz"><tr><td>1</td><td>4</td></tr><tr><td>0</td><td>2</td></tr></table></td></tr>
<tr><td>Triangular inferior</td><td>Cuadrada con ceros arriba de la diagonal</td><td><table class="matriz"><tr><td>1</td><td>0</td></tr><tr><td>4</td><td>2</td></tr></table></td></tr>
<tr><td>Simétrica</td><td>Es igual a su transpuesta</td><td><table class="matriz"><tr><td>1</td><td>7</td></tr><tr><td>7</td><td>2</td></tr></table></td></tr>
</table>

<p>En los ejemplos que siguen uso estas dos matrices:</p>
<div class="ec"><span>A =</span> <table class="matriz"><tr><td>2</td><td>1</td></tr><tr><td>5</td><td>3</td></tr></table> <span>B =</span> <table class="matriz"><tr><td>4</td><td>0</td></tr><tr><td>−2</td><td>6</td></tr></table></div>

<h3>3. Suma y resta</h3>
<p>Solo se puede si las dos son del mismo orden. Se opera elemento con elemento.</p>
<div class="ec"><span>A + B =</span> <table class="matriz"><tr><td>6</td><td>1</td></tr><tr><td>3</td><td>9</td></tr></table></div>
<div class="ec"><span>A − B =</span> <table class="matriz"><tr><td>−2</td><td>1</td></tr><tr><td>7</td><td>−3</td></tr></table></div>

<h3>4. Multiplicación escalar</h3>
<p>Multiplico cada elemento por el número.</p>
<div class="ec"><span>3A =</span> <table class="matriz"><tr><td>6</td><td>3</td></tr><tr><td>15</td><td>9</td></tr></table></div>

<h3>5. Multiplicación de matrices</h3>
<p>A · B solo existe si las columnas de A son las mismas que los renglones de B.
Si A es m × n y B es n × p, el resultado es m × p. Cada elemento es un renglón de A por una columna de B, sumando los productos.</p>
<ul>
<li>Renglón 1, columna 1: 2 · 4 + 1 · (−2) = 6</li>
<li>Renglón 1, columna 2: 2 · 0 + 1 · 6 = 6</li>
<li>Renglón 2, columna 1: 5 · 4 + 3 · (−2) = 14</li>
<li>Renglón 2, columna 2: 5 · 0 + 3 · 6 = 18</li>
</ul>
<div class="ec"><span>A · B =</span> <table class="matriz"><tr><td>6</td><td>6</td></tr><tr><td>14</td><td>18</td></tr></table> <span>pero B · A =</span> <table class="matriz"><tr><td>8</td><td>4</td></tr><tr><td>26</td><td>16</td></tr></table></div>
<p><b>Ojo:</b> el orden importa, en general A · B no es igual a B · A.</p>

<h3>6. Transpuesta</h3>
<p>Los renglones se vuelven columnas.</p>
<div class="ec"><span>M =</span> <table class="matriz"><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></table> <span>M<sup>T</sup> =</span> <table class="matriz"><tr><td>1</td><td>4</td></tr><tr><td>2</td><td>5</td></tr><tr><td>3</td><td>6</td></tr></table></div>

<h3>7. Inversa de 2 × 2</h3>
<p>La inversa cumple C · C<sup>−1</sup> = I. Para C con renglones (a, b) y (c, d):</p>
<p>C<sup>−1</sup> = 1/(ad − bc) por la matriz con renglones (d, −b) y (−c, a)</p>
<div class="ec"><span>C =</span> <table class="matriz"><tr><td>4</td><td>7</td></tr><tr><td>2</td><td>6</td></tr></table></div>
<p>ad − bc = 4 · 6 − 7 · 2 = 10</p>
<div class="ec"><span>C<sup>−1</sup> = 1/10</span> <table class="matriz"><tr><td>6</td><td>−7</td></tr><tr><td>−2</td><td>4</td></tr></table> <span>=</span> <table class="matriz"><tr><td>0.6</td><td>−0.7</td></tr><tr><td>−0.2</td><td>0.4</td></tr></table></div>
<p><b>Comprobación:</b></p>
<div class="ec"><span>C · C<sup>−1</sup> =</span> <table class="matriz"><tr><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td></tr></table> <span>✔</span></div>
<p>Si ad − bc = 0, la matriz no tiene inversa.</p>
</section>`;
