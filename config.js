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
  firebase: {
  apiKey: "AIzaSyAQ64rQJMKSLQSCqQ-ko18RpE4HCN3kF_E",
  authDomain: "minha-estante-f3cd9.firebaseapp.com",
  projectId: "minha-estante-f3cd9",
  storageBucket: "minha-estante-f3cd9.firebasestorage.app",
  messagingSenderId: "365756869753",
  appId: "1:365756869753:web:d4324a846c45a838b538a8",
  measurementId: "G-35B19ME0S5"
},

  // 2) Chave da API do Google Books (opcional, mas melhora muito as buscas e as capas).
  //    Cole a chave entre as aspas.
  googleBooksKey: "AIzaSyCgbXjA8FkySHZpHRqOjuVRrOpF4vn2V1w"

};
