// Récupérer les données avec fetch() - Mecanisme asynchrone - promesse d'execution

fetch('http://127.0.0.1:5501/js/data/products.json')
    .then((response) => {

        console.log(response);

        return response.json()


    }) // Transformer la réponse en JSON
    .then(
        (data) => {
            console.log(data)

            // Retransformer en chaine de caractères pour le stocker
            localStorage.setItem("articles", JSON.stringify(data) );


            const gamesContainer = document.querySelector('.habits-container');

            data.forEach(element => {
                console.log(element);
                
                const article = document.createElement('article')
                article.classList.add("habit")
                article.innerHTML=`
                <img src="" >
                <h2>${element.title}</h2>
                <img src="${element.imageurl}" alt="${element.title}">
                <p>$${element.price}</p>
                <p>${element.description}</p>
                <a href="detail">Voir détails</a>
                <p>Stock: ${element.stock}</p>
                <p>Note: ${element.rating}</p>
                `
                gamesContainer.appendChild(article)
            });

        }
    ).catch((error) => {
        console.log("Une erreur est survenue : " + error);
    }); // Gérer les erreurs

// Comment stocker les données coté navigateur pour eviter les appels réseaux

// localStorage evite de faire trop d'appels reseaux en stockant les données coté client
// Attention : localStorage ne gère que des chaines de caractères
// Attention : localStorage est synchrone
// Attention : localStorage est propre à chaque domaine
// Attention : permet des stocker des données qui ne sont pas importantes

// console.log( JSON.parse(localStorage.getItem("articles")) );
let mybutton = document.getElementById("myBtn1");

      // When the user scrolls down 20px from the top of the document, show the button
      window.onscroll = function () {
        scrollFunction();
      };

      function scrollFunction() {
        if (
          document.body.scrollTop > 500 ||
          document.documentElement.scrollTop > 500
        ) {
          mybutton.style.display = "flex";
        } else {
          mybutton.style.display = "none";
        }
      }
      // When the user clicks on the button, scroll to the top of the document
      function topFunction() {
        document.body.scrollTop = 0; // For Safari
        document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
      }