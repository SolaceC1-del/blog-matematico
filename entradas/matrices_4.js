contenidoEntrada = `
<style>
    .ec { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 10px 0; overflow-x: auto; }
    .matriz { border-collapse: separate; border-spacing: 0; border-left: 2px solid #222; border-right: 2px solid #222; border-radius: 12px; }
    .matriz td { padding: 3px 9px; text-align: center; }
    .matriz td.barra { border-left: 1px solid #222; }
</style>
<section>
<h2>Matrices IV</h2>
<h3>1. Matriz inversa (n × n)</h3>
<p>Escribo [N | I] y aplico Gauss-Jordan hasta tener [I | N<sup>−1</sup>]. Solo existe si |N| no es 0.</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>0</td><td>1</td><td class="barra">1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td class="barra">0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>3</td><td class="barra">0</td><td>0</td><td>1</td></tr></table></div>
<p>R3 − R1:</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>0</td><td>1</td><td class="barra">1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td class="barra">0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>2</td><td class="barra">−1</td><td>0</td><td>1</td></tr></table></div>
<p>R3 − R2:</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>0</td><td>1</td><td class="barra">1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td class="barra">0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td class="barra">−1</td><td>−1</td><td>1</td></tr></table></div>
<p>R1 − R3 y R2 − R3:</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>0</td><td>0</td><td class="barra">2</td><td>1</td><td>−1</td></tr><tr><td>0</td><td>1</td><td>0</td><td class="barra">1</td><td>2</td><td>−1</td></tr><tr><td>0</td><td>0</td><td>1</td><td class="barra">−1</td><td>−1</td><td>1</td></tr></table></div>
<div class="ec"><span>N<sup>−1</sup> =</span> <table class="matriz"><tr><td>2</td><td>1</td><td>−1</td></tr><tr><td>1</td><td>2</td><td>−1</td></tr><tr><td>−1</td><td>−1</td><td>1</td></tr></table></div>
<p><b>Comprobación:</b> N · N<sup>−1</sup> = I ✔</p>

<h3>2. Regla de Cramer</h3>
<p>Sirve cuando hay igual número de ecuaciones que de incógnitas y |A| no es 0.
Para cada incógnita, cambio su columna por los resultados y divido ese determinante entre |A|.</p>
<p>Uso el sistema de Matrices III:</p>
<div class="ec"><span>A =</span> <table class="matriz"><tr><td>1</td><td>1</td><td>1</td></tr><tr><td>2</td><td>−1</td><td>1</td></tr><tr><td>1</td><td>2</td><td>−1</td></tr></table> <span>resultados =</span> <table class="matriz"><tr><td>6</td></tr><tr><td>3</td></tr><tr><td>2</td></tr></table></div>
<ul>
<li>|A| = 7</li>
<li>|A<sub>x</sub>| = 7, entonces x = 7/7 = 1</li>
<li>|A<sub>y</sub>| = 14, entonces y = 14/7 = 2</li>
<li>|A<sub>z</sub>| = 21, entonces z = 21/7 = 3</li>
</ul>

<h3>3. Ecuaciones cuadráticas</h3>
<p>Tienen la forma ax<sup>2</sup> + bx + c = 0, con a distinto de 0. Fórmula general:</p>
<p>x = (−b ± √(b<sup>2</sup> − 4ac)) / 2a</p>
<p><b>Ejemplo:</b> 2x<sup>2</sup> + 3x − 2 = 0</p>
<ul>
<li>a = 2, b = 3, c = −2</li>
<li>b<sup>2</sup> − 4ac = 9 + 16 = 25</li>
<li>x = (−3 ± 5) / 4, entonces x = 0.5 o x = −2</li>
</ul>
<p>El discriminante b<sup>2</sup> − 4ac dice cuántas soluciones reales hay: dos si es positivo,
una si es 0 y ninguna si es negativo.</p>

<h3>4. Ecuaciones matriciales</h3>
<p>La incógnita es una matriz X. No existe la división de matrices, se multiplica por la inversa y
se respeta el lado:</p>
<ul>
<li>Si A · X = B, entonces X = A<sup>−1</sup> · B</li>
<li>Si X · A = B, entonces X = B · A<sup>−1</sup></li>
</ul>
<p><b>Ejemplo:</b> A · X = B</p>
<div class="ec"><span>A =</span> <table class="matriz"><tr><td>2</td><td>1</td></tr><tr><td>5</td><td>3</td></tr></table> <span>B =</span> <table class="matriz"><tr><td>4</td></tr><tr><td>11</td></tr></table></div>
<div class="ec"><span>X = A<sup>−1</sup> · B =</span> <table class="matriz"><tr><td>3</td><td>−1</td></tr><tr><td>−5</td><td>2</td></tr></table> <span>·</span> <table class="matriz"><tr><td>4</td></tr><tr><td>11</td></tr></table> <span>=</span> <table class="matriz"><tr><td>1</td></tr><tr><td>2</td></tr></table></div>
<p><b>Comprobación:</b> 2·1 + 1·2 = 4 y 5·1 + 3·2 = 11 ✔</p>
</section>`;