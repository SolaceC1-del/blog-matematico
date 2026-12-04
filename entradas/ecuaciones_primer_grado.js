contenidoEntrada = `
<section>
    <h2>Ecuaciones de primer grado</h2>
    <p>Una ecuación es una igualdad con un valor desconocido (la incógnita). Es de
    primer grado cuando la incógnita tiene exponente 1, por ejemplo 3x + 7 = 22.
    Resolverla es encontrar el valor de x que hace verdadera la igualdad.</p>
    <p><b>Regla principal:</b> la igualdad es como una balanza. Lo que le hago a un
    lado se lo tengo que hacer al otro.</p>

    <h3>Procedimiento</h3>
    <ol>
        <li>Si hay fracciones, multiplico toda la ecuación por el mínimo común múltiplo de los denominadores.</li>
        <li>Si hay paréntesis, los quito con la propiedad distributiva.</li>
        <li>Paso los términos con x a un lado y los números al otro, haciendo la operación contraria en los dos lados.</li>
        <li>Junto los términos semejantes.</li>
        <li>Divido los dos lados entre el número que acompaña a x.</li>
        <li>Compruebo: sustituyo el valor en la ecuación original y los dos lados deben dar lo mismo.</li>
    </ol>

    <h3>Ejemplo 1: ecuación sencilla</h3>
    <p>3x + 7 = 22</p>
    <ol>
        <li>Resto 7 en los dos lados: 3x = 15</li>
        <li>Divido entre 3: x = 5</li>
    </ol>
    <p><b>Comprobación:</b> 3 · 5 + 7 = 22 ✔</p>

    <h3>Ejemplo 2: con paréntesis y x en los dos lados</h3>
    <p>5(x − 2) = 2x + 11</p>
    <ol>
        <li>Quito el paréntesis: 5x − 10 = 2x + 11</li>
        <li>Resto 2x en los dos lados: 3x − 10 = 11</li>
        <li>Sumo 10 en los dos lados: 3x = 21</li>
        <li>Divido entre 3: x = 7</li>
    </ol>
    <p><b>Comprobación:</b> izquierda 5(7 − 2) = 25, derecha 2 · 7 + 11 = 25 ✔</p>

    <h3>Ejemplo 3: con fracciones</h3>
    <p>x/2 + x/3 = 10</p>
    <ol>
        <li>El mínimo común múltiplo de 2 y 3 es 6. Multiplico todo por 6: 3x + 2x = 60</li>
        <li>Junto términos semejantes: 5x = 60</li>
        <li>Divido entre 5: x = 12</li>
    </ol>
    <p><b>Comprobación:</b> 12/2 + 12/3 = 6 + 4 = 10 ✔</p>

    <h3>Casos especiales</h3>
    <p>A veces la x se cancela. Entonces reviso qué igualdad quedó.</p>
    <table class="tabla" border="1" cellpadding="6">
        <tr><th>Ecuación</th><th>Al simplificar queda</th><th>Conclusión</th></tr>
        <tr><td>2(x + 3) = 2x + 5</td><td>6 = 5 (falso)</td><td>No tiene solución</td></tr>
        <tr><td>3(x + 1) = 3x + 3</td><td>3 = 3 (verdadero)</td><td>Cualquier número es solución</td></tr>
    </table>
</section>`;