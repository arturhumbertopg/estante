// Configurações da Minha estante.
// Este é o único arquivo que você precisa editar. Veja o passo a passo no LEIA-ME.txt.

window.ESTANTE_CONFIG = {

  // 1) Login com Google e sincronização entre aparelhos (Firebase).
  //    Troque o null pelo bloco "firebaseConfig" que o Firebase mostra ao registrar o app da Web.
  //    Exemplo do formato:
  //    firebase: {
  //      apiKey: "AIza...",
  //      authDomain: "minha-estante-xxxx.firebaseapp.com",
  //      projectId: "minha-estante-xxxx",
  //      storageBucket: "minha-estante-xxxx.firebasestorage.app",
  //      messagingSenderId: "1234567890",
  //      appId: "1:1234567890:web:abc123"
  //    },
  //    Enquanto estiver null, o app funciona só no aparelho, sem login.
  firebase: null,

  // 2) Chave da API do Google Books (opcional, mas melhora muito as buscas e as capas).
  //    Cole a chave entre as aspas.
  googleBooksKey: ""

};
