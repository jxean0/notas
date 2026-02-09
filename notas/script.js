var notas = [];
var contador = 1;

document.getElementById('btnAgregar').onclick = function() {
    var titulo = document.getElementById('inputTitulo').value;
    var contenido = document.getElementById('inputContenido').value;
    
    if (titulo == '' || contenido == '') {
        alert('Debes llenar todos los campos');
        return;
    }
    
    var nuevaNota = {
        id: contador,
        titulo: titulo,
        contenido: contenido,
        destacada: false
    };
    
    notas.push(nuevaNota);
    contador = contador + 1;
    
    document.getElementById('inputTitulo').value = '';
    document.getElementById('inputContenido').value = '';
    
    mostrarNotas();
};

function mostrarNotas() {
    var html = '';
    
    for (var i = 0; i < notas.length; i++) {
        var nota = notas[i];
        var claseNota = 'nota';
        
        if (nota.destacada == true) {
            claseNota = 'nota destacada';
        }
        
        var simbolo = '☆';
        if (nota.destacada == true) {
            simbolo = '★';
        }
        
        html = html + '<div class="' + claseNota + '">';
        html = html + '<h3>' + nota.titulo + '</h3>';
        html = html + '<p>' + nota.contenido + '</p>';
        html = html + '<div class="botones">';
        html = html + '<button onclick="destacar(' + nota.id + ')">' + simbolo + '</button>';
        html = html + '<button onclick="eliminar(' + nota.id + ')">X</button>';
        html = html + '</div>';
        html = html + '</div>';
    }
    
    document.getElementById('listaNotas').innerHTML = html;
}

function destacar(id) {
    for (var i = 0; i < notas.length; i++) {
        if (notas[i].id == id) {
            if (notas[i].destacada == true) {
                notas[i].destacada = false;
            } else {
                notas[i].destacada = true;
            }
            break;
        }
    }
    mostrarNotas();
}

function eliminar(id) {
    var confirmar = confirm('¿Seguro que quieres borrar esta nota?');
    
    if (confirmar == true) {
        var notasNuevas = [];
        for (var i = 0; i < notas.length; i++) {
            if (notas[i].id != id) {
                notasNuevas.push(notas[i]);
            }
        }
        notas = notasNuevas;
        mostrarNotas();
    }
}