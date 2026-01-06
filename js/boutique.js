// Récupérer les données avec fetch() - Mecanisme asynchrone - promesse d'execution

fetch('http://127.0.0.1:5500/products.json')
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