/*====================================
    NAVIGATION ENTRE LES PAGES
====================================*/

function showPage(pageId) {

    // Cacher toutes les pages
    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page){
        page.classList.add("d-none");
    });

    // Afficher la page choisie
    document.getElementById(pageId).classList.remove("d-none");

    // Bouton actif
    let buttons = document.querySelectorAll(".menu-btn");

    buttons.forEach(function(btn){
        btn.classList.remove("active");
    });

    event.target.classList.add("active");

}


/*====================================
      METHODE DE CRAMER
====================================*/

// Déterminant d'une matrice 3x3
function determinant(a,b,c,d,e,f,g,h,i){

    return a*(e*i-f*h)
         - b*(d*i-f*g)
         + c*(d*h-e*g);

}


// Résolution
function resoudreCramer(){

    // Lecture des valeurs
    let a11=parseFloat(document.getElementById("a11").value);
    let a12=parseFloat(document.getElementById("a12").value);
    let a13=parseFloat(document.getElementById("a13").value);

    let a21=parseFloat(document.getElementById("a21").value);
    let a22=parseFloat(document.getElementById("a22").value);
    let a23=parseFloat(document.getElementById("a23").value);

    let a31=parseFloat(document.getElementById("a31").value);
    let a32=parseFloat(document.getElementById("a32").value);
    let a33=parseFloat(document.getElementById("a33").value);

    let b1=parseFloat(document.getElementById("b1").value);
    let b2=parseFloat(document.getElementById("b2").value);
    let b3=parseFloat(document.getElementById("b3").value);


    // Déterminant principal
    let D=determinant(
        a11,a12,a13,
        a21,a22,a23,
        a31,a32,a33
    );


    if(D===0){

        document.getElementById("resultat").innerHTML=

        "<div class='alert alert-danger'>Le système n'a pas de solution unique.</div>";

        return;

    }


    // Dx
    let Dx=determinant(
        b1,a12,a13,
        b2,a22,a23,
        b3,a32,a33
    );


    // Dy
    let Dy=determinant(
        a11,b1,a13,
        a21,b2,a23,
        a31,b3,a33
    );


    // Dz
    let Dz=determinant(
        a11,a12,b1,
        a21,a22,b2,
        a31,a32,b3
    );


    let x=Dx/D;
    let y=Dy/D;
    let z=Dz/D;


    document.getElementById("resultat").innerHTML=`

        <div class="result-box">

            <h4 class="text-success">Résultat</h4>

            <p><strong>X = </strong>${x.toFixed(2)}</p>

            <p><strong>Y = </strong>${y.toFixed(2)}</p>

            <p><strong>Z = </strong>${z.toFixed(2)}</p>

        </div>

    `;

}


// djkfshfkj

/*====================================
      REDIMENSIONNEMENT IMAGE
====================================*/

function resizeImage() {

    let largeur = document.getElementById("largeur").value;
    let hauteur = document.getElementById("hauteur").value;

    let photo = document.getElementById("photo");

    photo.style.width = largeur + "px";
    photo.style.height = hauteur + "px";

    document.getElementById("valLargeur").innerHTML = largeur + " px";
    document.getElementById("valHauteur").innerHTML = hauteur + " px";

}


/*====================================
      PANNEAU PUBLICITAIRE
====================================*/

let images = [

    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg",
    "images/image4.jpg"

];

let index = 0;

function changerImage() {

    let pub = document.getElementById("pubImage");

    if(pub){

        index++;

        if(index >= images.length){
            index = 0;
        }

        pub.src = images[index];

    }

}

// Changement toutes les 2 secondes
setInterval(changerImage,2000);

// kdjskldjsk

/*====================================
        DATATABLE
====================================*/

$(document).ready(function(){

    $('#produits').DataTable();

    calculerTable();

});

function calculerTable(){

    let lignes=document.querySelectorAll("#produits tbody tr");

    let total=0;

    let prix=[];

    let noms=[];

    lignes.forEach(function(ligne){

        let nom=ligne.cells[0].innerHTML;

        let p=parseFloat(ligne.cells[1].innerHTML);

        let q=parseFloat(ligne.cells[2].innerHTML);

        let montant=p*q;

        ligne.cells[3].innerHTML=montant.toFixed(2);

        total+=montant;

        prix.push(p);

        noms.push(nom);

    });

    document.getElementById("total").innerHTML=total.toFixed(2);

    document.getElementById("min").innerHTML=Math.min(...prix);

    document.getElementById("max").innerHTML=Math.max(...prix);

    let moyenne=prix.reduce((a,b)=>a+b,0)/prix.length;

    document.getElementById("moyenne").innerHTML=moyenne.toFixed(2);

    graphique(noms,prix);

}

/*====================================
          CHART JS
====================================*/

function graphique(labels,data){

    new Chart(document.getElementById("graphique"),{

        type:'bar',

        data:{

            labels:labels,

            datasets:[{

                label:'Prix',

                data:data,

                backgroundColor:[
                    '#0d6efd',
                    '#198754',
                    '#ffc107',
                    '#dc3545',
                    '#6610f2'
                ],

                borderRadius:8

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{
                    display:false
                }

            }

        }

    });

}