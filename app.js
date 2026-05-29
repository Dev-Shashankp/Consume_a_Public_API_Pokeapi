// Simple PokéAPI project
// This file uses plain JavaScript so it is easy to read and edit.

var apiUrl = 'https://pokeapi.co/api/v2';

var loadButton = document.getElementById('load-data');
var errorButton = document.getElementById('simulate-error');
var typeSelect = document.getElementById('type-select');
var statusBox = document.getElementById('status');
var pokemonGrid = document.getElementById('pokemon-grid');
var typeEndpointUrl = document.getElementById('type-endpoint-url');
var typeResults = document.getElementById('type-results');

loadButton.onclick = function () {
  loadAllData(false);
};

errorButton.onclick = function () {
  loadAllData(true);
};

typeSelect.onchange = function () {
  loadTypeData();
};

function loadAllData(makeError) {
  pokemonGrid.innerHTML = '';
  typeResults.innerHTML = '';
  showStatus('Loading data from PokéAPI...', false);

  var selectedType = typeSelect.value;
  var urlToUse = apiUrl;

  if (makeError === true) {
    urlToUse = 'https://pokeapi.co/api/v2/not-a-real-route';
  }

  fetch(urlToUse + '/pokemon?limit=12')
    .then(function (response) {
      if (response.ok === false) {
        throw new Error('Request failed with status ' + response.status + '.');
      }
      return response.json();
    })
    .then(function (pokemonList) {
      var detailRequests = [];

      for (var i = 0; i < pokemonList.results.length; i++) {
        detailRequests.push(fetchPokemonDetails(pokemonList.results[i].url));
      }

      return Promise.all(detailRequests);
    })
    .then(function (pokemonDetails) {
      showPokemonCards(pokemonDetails);
      return fetchType(selectedType, urlToUse);
    })
    .then(function (typeData) {
      showTypeInfo(typeData);
      showStatus('Success! Loaded Pokémon cards and ' + selectedType + ' type data.', false);
    })
    .catch(function (error) {
      console.log(error);
      showStatus('Unable to load API data. ' + error.message, true);
    });
}

function loadTypeData() {
  var selectedType = typeSelect.value;

  typeResults.innerHTML = '';
  typeEndpointUrl.textContent = '/type/' + selectedType;
  showStatus('Loading ' + selectedType + ' type data from PokéAPI...', false);

  fetchType(selectedType, apiUrl)
    .then(function (typeData) {
      showTypeInfo(typeData);
      showStatus('Success! Loaded ' + selectedType + ' type data from /type/' + selectedType + '.', false);
    })
    .catch(function (error) {
      console.log(error);
      showStatus('Unable to load ' + selectedType + ' type data. ' + error.message, true);
    });
}

function fetchPokemonDetails(url) {
  return fetch(url)
    .then(function (response) {
      if (response.ok === false) {
        throw new Error('Request failed with status ' + response.status + '.');
      }
      return response.json();
    });
}

function fetchType(typeName, baseUrl) {
  return fetch(baseUrl + '/type/' + typeName)
    .then(function (response) {
      if (response.ok === false) {
        throw new Error('Request failed with status ' + response.status + '.');
      }
      return response.json();
    });
}

function showPokemonCards(pokemonList) {
  var html = '';

  for (var i = 0; i < pokemonList.length; i++) {
    var pokemon = pokemonList[i];
    var image = pokemon.sprites.front_default;

    if (pokemon.sprites.other['official-artwork'].front_default !== null) {
      image = pokemon.sprites.other['official-artwork'].front_default;
    }

    var typeHtml = '';

    for (var j = 0; j < pokemon.types.length; j++) {
      typeHtml += '<span class="pill">' + pokemon.types[j].type.name + '</span>';
    }

    html += '<article class="card">';
    html += '<img src="' + image + '" alt="' + capitalize(pokemon.name) + ' artwork" />';
    html += '<h3>#' + pokemon.id + ' ' + pokemon.name + '</h3>';
    html += '<p><strong>Height:</strong> ' + pokemon.height / 10 + ' m</p>';
    html += '<p><strong>Weight:</strong> ' + pokemon.weight / 10 + ' kg</p>';
    html += '<div aria-label="Types for ' + pokemon.name + '">' + typeHtml + '</div>';
    html += '</article>';
  }

  pokemonGrid.innerHTML = html;
}

function showTypeInfo(typeData) {
  var doubleDamageTo = makeTypeList(typeData.damage_relations.double_damage_to);
  var doubleDamageFrom = makeTypeList(typeData.damage_relations.double_damage_from);
  var halfDamageFrom = makeTypeList(typeData.damage_relations.half_damage_from);
  var samplePokemon = '';

  for (var i = 0; i < 10; i++) {
    if (i > 0) {
      samplePokemon += ', ';
    }

    var pokemonName = typeData.pokemon[i].pokemon.name;
    pokemonName = pokemonName.replaceAll('-', ' ');
    samplePokemon += capitalizeWords(pokemonName);
  }

  typeEndpointUrl.textContent = '/type/' + typeData.name;

  var html = '';
  html += '<li><strong>API endpoint:</strong> /type/' + typeData.name + '</li>';
  html += '<li><strong>Type name:</strong> ' + capitalize(typeData.name) + '</li>';
  html += '<li><strong>Double damage to:</strong> ' + doubleDamageTo + '</li>';
  html += '<li><strong>Double damage from:</strong> ' + doubleDamageFrom + '</li>';
  html += '<li><strong>Half damage from:</strong> ' + halfDamageFrom + '</li>';
  html += '<li><strong>Sample Pokémon with this type:</strong> ' + samplePokemon + '</li>';

  typeResults.innerHTML = html;
}

function makeTypeList(types) {
  if (types.length === 0) {
    return 'None listed';
  }

  var names = [];

  for (var i = 0; i < types.length; i++) {
    names.push(capitalize(types[i].name));
  }

  return names.join(', ');
}

function showStatus(message, isError) {
  statusBox.textContent = message;

  if (isError === true) {
    statusBox.classList.add('error');
  } else {
    statusBox.classList.remove('error');
  }
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function capitalizeWords(text) {
  var words = text.split(' ');
  var newWords = [];

  for (var i = 0; i < words.length; i++) {
    newWords.push(capitalize(words[i]));
  }

  return newWords.join(' ');
}
