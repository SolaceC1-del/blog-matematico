contenidoEntrada = `
<style>
    .ec { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 10px 0; overflow-x: auto; }
    .matriz { border-collapse: separate; border-spacing: 0; border-left: 2px solid #222; border-right: 2px solid #222; border-radius: 12px; }
    .matriz td { padding: 3px 9px; text-align: center; }
    .matriz td.barra { border-left: 1px solid #222; }
</style>
<section>
<h2>Matrices III: Sistemas de ecuaciones</h2>
<p>Un sistema son varias ecuaciones que se deben cumplir al mismo tiempo. Voy a resolver este:</p>
<ul><li>x + y + z = 6</li><li>2x − y + z = 3</li><li>x + 2y − z = 2</li></ul>

<h3>1. Matriz aumentada (expandida)</h3>
<p>Escribo los coeficientes y, después de la línea, los resultados.</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>2</td><td>−1</td><td>1</td><td class="barra">3</td></tr><tr><td>1</td><td>2</td><td>−1</td><td class="barra">2</td></tr></table></div>
<p>Con los renglones puedo hacer tres operaciones sin cambiar la solución: intercambiarlos,
multiplicar uno por un número distinto de 0, o sumarle a uno un múltiplo de otro.</p>

<h3>2. Método de Gauss</h3>
<p>Hago ceros debajo de la diagonal.</p>
<p>R2 − 2·R1 y R3 − R1:</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>0</td><td>−3</td><td>−1</td><td class="barra">−9</td></tr><tr><td>0</td><td>1</td><td>−2</td><td class="barra">−4</td></tr></table></div>
<p>Intercambio R2 y R3:</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>0</td><td>1</td><td>−2</td><td class="barra">−4</td></tr><tr><td>0</td><td>−3</td><td>−1</td><td class="barra">−9</td></tr></table></div>
<p>R3 + 3·R2:</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>0</td><td>1</td><td>−2</td><td class="barra">−4</td></tr><tr><td>0</td><td>0</td><td>−7</td><td class="barra">−21</td></tr></table></div>
<p>Ahora sustituyo de abajo hacia arriba:</p>
<ul>
<li>−7z = −21, entonces z = 3</li>
<li>y − 2·3 = −4, entonces y = 2</li>
<li>x + 2 + 3 = 6, entonces x = 1</li>
</ul>

<h3>3. Método de Gauss-Jordan</h3>
<p>Sigo hasta tener la identidad a la izquierda.</p>
<p>R3 ÷ (−7):</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>0</td><td>1</td><td>−2</td><td class="barra">−4</td></tr><tr><td>0</td><td>0</td><td>1</td><td class="barra">3</td></tr></table></div>
<p>R2 + 2·R3 y R1 − R3:</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>1</td><td>0</td><td class="barra">3</td></tr><tr><td>0</td><td>1</td><td>0</td><td class="barra">2</td></tr><tr><td>0</td><td>0</td><td>1</td><td class="barra">3</td></tr></table></div>
<p>R1 − R2:</p>
<div class="ec"><table class="matriz"><tr><td>1</td><td>0</td><td>0</td><td class="barra">1</td></tr><tr><td>0</td><td>1</td><td>0</td><td class="barra">2</td></tr><tr><td>0</td><td>0</td><td>1</td><td class="barra">3</td></tr></table></div>
<p>Se lee directo: x = 1, y = 2, z = 3.</p>
<p><b>Comprobación:</b> 1 + 2 + 3 = 6, 2 − 2 + 3 = 3 y 1 + 4 − 3 = 2 ✔</p>

<h3>Casos especiales</h3>
<ul>
<li>Si queda un renglón como 0 0 0 | 5, el sistema no tiene solución.</li>
<li>Si no pasa eso y hay menos renglones útiles que incógnitas (queda 0 0 0 | 0 en este caso de 3 × 3), hay infinitas soluciones.</li>
</ul>
</section>`;