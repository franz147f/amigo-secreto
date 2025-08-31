alert("Bienvenido al challenge amigo secreto")
let amigosIngresados=[]
function agregarAmigo(){
    let nombre=document.getElementById("amigo").value;
    if(nombre !=""){
        amigosIngresados.push(nombre);
        document.querySelector('#amigo').value="";
        mostrar_amigos();
        document.getElementById('sorteo').removeAttribute('disabled')
    }else{
        alert("ingrese un nombre valido")
    }
    console.log(amigosIngresados);
}
function mostrar_amigos(){
    // selecciona el elemento ul
    let titulo=document.querySelector('ul');
    // vacia los elementos de la lista
    titulo.innerHTML="";
    // por cada amigo recorre un indice
    for(let i=0;i<amigosIngresados.length;i++){
        // crea un elemento nuevo constante que se inserta con el indice de ese amigo 
        const li=document.createElement("li")
        li.textContent=amigosIngresados[i]
        console.log(i)
        /* luego en ese titulo va creando hijos
            <ul id="lista-amigos">
                <li>Ana</li>
                <li>Beto</li>
                <li>Carla</li>
            </ul>
            */ 
        titulo.appendChild(li)
    }
    return;
}
function indiceRandom(){
    let indice=Math.floor(Math.random()*amigosIngresados.length)
    console.log(indice)
    return indice
}
function limpiar(){
     let titulo=document.querySelector('ul');
    // vacia los elementos de la lista
    titulo.innerHTML=""

}
function sortearAmigo(){
    if(amigosIngresados.length==0){
        alert("no hay amigos ingresados")
        return
    }
    let amigo=indiceRandom();
    limpiar()
    console.log(amigosIngresados[amigo])
    let amigoSecreto=document.getElementById('resultado')
    amigoSecreto.innerHTML=amigosIngresados[amigo];


}