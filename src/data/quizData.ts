import { Category, Question } from '@/types/quiz';

export const CATEGORIES: Category[] = [
  {
    id: 'javascript',
    title: 'JavaScript',
    description: 'Types, tableaux, portée et subtilités JS',
    icon: 'logo-javascript',
    color: '#F7DF1E',
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    description: 'Interfaces, génériques et typage strict',
    icon: 'code-slash',
    color: '#3178C6',
  },
  {
    id: 'react',
    title: 'React & Native',
    description: 'Hooks, cycle de vie et composants',
    icon: 'logo-react',
    color: '#38BDF8',
  },
  {
    id: 'nodejs',
    title: 'Node.js & API',
    description: 'Express, HTTP, middlewares et backend',
    icon: 'logo-nodejs',
    color: '#22C55E',
  },
  {
    id: 'git',
    title: 'Git & GitHub',
    description: 'Branches, commits, PR et collaboration',
    icon: 'git-branch',
    color: '#F97316',
  },
  {
    id: 'sql',
    title: 'SQL',
    description: 'Requêtes, jointures et agrégations',
    icon: 'server-outline',
    color: '#A855F7',
  },
];

export const QUESTIONS: Question[] = [
  // ================= JAVASCRIPT =================
  {
    id: 'js-1',
    categoryId: 'javascript',
    difficulty: 'Débutant',
    question: "Qu'affiche ce code dans la console ?",
    codeSnippet: 'console.log(typeof null);',
    options: ["'null'", "'object'", "'undefined'", "'boolean'"],
    correctIndex: 1,
    explanation:
      "C'est un bug historique de JavaScript conservé pour la rétrocompatibilité : typeof null renvoie toujours 'object'.",
  },
  {
    id: 'js-2',
    categoryId: 'javascript',
    difficulty: 'Intermédiaire',
    question: "Quelle valeur sera affichée à la fin ?",
    codeSnippet: 'const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);',
    options: ['1', '2', '3', 'Une erreur est levée'],
    correctIndex: 2,
    explanation:
      'Les tableaux sont passés par référence. `b` et `a` pointent vers le même tableau en mémoire, donc modifier `b` modifie aussi `a`.',
  },
  {
    id: 'js-3',
    categoryId: 'javascript',
    difficulty: 'Débutant',
    question:
      'Quelle méthode crée un nouveau tableau en transformant chaque élément sans modifier le tableau d’origine ?',
    options: ['.map()', '.forEach()', '.push()', '.splice()'],
    correctIndex: 0,
    explanation:
      '.map() retourne un nouveau tableau de même taille, tandis que .forEach() retourne undefined et .splice() modifie le tableau existant.',
  },
  {
    id: 'js-4',
    categoryId: 'javascript',
    difficulty: 'Débutant',
    question: "Quelle est la différence entre `==` et `===` ?",
    options: [
      '`===` est plus lent que `==`',
      '`===` compare la valeur ET le type sans conversion implicite',
      '`==` ne fonctionne que pour les nombres',
      'Il n’y a aucune différence',
    ],
    correctIndex: 1,
    explanation:
      "`==` effectue une coercition de type (ex: 5 == '5' est true), alors que `===` vérifie l'égalité stricte.",
  },
  {
    id: 'js-5',
    categoryId: 'javascript',
    difficulty: 'Intermédiaire',
    question: "Qu'affiche cette expression ?",
    codeSnippet: "console.log(1 + '2' + 3);",
    options: ['6', "'33'", "'123'", 'NaN'],
    correctIndex: 2,
    explanation:
      "L'opérateur `+` évalue de gauche à droite : `1 + '2'` devient la chaîne `'12'`, puis `'12' + 3` devient `'123'`.",
  },

  // ================= TYPESCRIPT =================
  {
    id: 'ts-1',
    categoryId: 'typescript',
    difficulty: 'Intermédiaire',
    question: 'Quelle capacité possède `interface` par rapport à `type` ?',
    options: [
      'La fusion de déclarations (declaration merging)',
      'Elle peut représenter un type union directement',
      'Elle n’est vérifiée qu’à l’exécution',
      'Elle ne supporte pas l’héritage',
    ],
    correctIndex: 0,
    explanation:
      'Si tu déclares deux fois une même `interface`, TypeScript les fusionne automatiquement, ce qui est impossible avec `type`.',
  },
  {
    id: 'ts-2',
    categoryId: 'typescript',
    difficulty: 'Débutant',
    question: 'Que signifie le `?` dans la propriété suivante ?',
    codeSnippet: 'interface User {\n  name: string;\n  age?: number;\n}',
    options: [
      '`age` peut être null uniquement',
      '`age` est optionnelle (number | undefined)',
      '`age` est en lecture seule',
      '`age` est obligatoire',
    ],
    correctIndex: 1,
    explanation:
      'Le modificateur `?` rend la propriété optionnelle lors de la création d’un objet de type `User`.',
  },
  {
    id: 'ts-3',
    categoryId: 'typescript',
    difficulty: 'Intermédiaire',
    question:
      'Quel type est plus sûr que `any` car il oblige à vérifier le type avant utilisation ?',
    options: ['never', 'void', 'unknown', 'object'],
    correctIndex: 2,
    explanation:
      '`unknown` accepte n’importe quelle valeur, mais TypeScript t’interdit d’appeler des méthodes dessus tant que tu n’as pas vérifié son type (type narrowing).',
  },
  {
    id: 'ts-4',
    categoryId: 'typescript',
    difficulty: 'Intermédiaire',
    question: 'Que permet `<T>` dans cette signature de fonction ?',
    codeSnippet: 'function identity<T>(arg: T): T {\n  return arg;\n}',
    options: [
      'De définir un type générique réutilisable selon l’appel',
      'De forcer `arg` à être un tableau',
      'De rendre la fonction asynchrone',
      'De transformer le type en string',
    ],
    correctIndex: 0,
    explanation:
      'Les génériques (`<T>`) permettent d’écrire des fonctions ou composants flexibles tout en conservant le typage exact.',
  },
  {
    id: 'ts-5',
    categoryId: 'typescript',
    difficulty: 'Avancé',
    question: 'Que fait le type utilitaire `Readonly<User>` ?',
    options: [
      'Il supprime toutes les méthodes de User',
      'Il rend toutes les propriétés optionnelles',
      'Il sélectionne uniquement les propriétés string',
      'Il rend toutes les propriétés de User non modifiables',
    ],
    correctIndex: 3,
    explanation:
      '`Readonly<T>` empêche toute réassignation des propriétés de l’objet à la compilation.',
  },

  // ================= REACT & NATIVE =================
  {
    id: 'react-1',
    categoryId: 'react',
    difficulty: 'Débutant',
    question: 'Quel Hook permet de gérer un état local dans un composant fonctionnel ?',
    options: ['useState', 'useRef', 'useMemo', 'useContext'],
    correctIndex: 0,
    explanation:
      '`useState` retourne la valeur actuelle de l’état et une fonction pour la mettre à jour et déclencher un re-rendu.',
  },
  {
    id: 'react-2',
    categoryId: 'react',
    difficulty: 'Débutant',
    question: 'Pourquoi faut-il fournir une prop `key` unique lors d’un `.map()` ?',
    options: [
      'Pour styliser chaque élément automatiquement',
      'Pour aider React à identifier quels éléments ont changé, été ajoutés ou supprimés',
      'Pour trier le tableau automatiquement',
      'C’est obligatoire uniquement en React Native',
    ],
    correctIndex: 1,
    explanation:
      'La `key` permet à l’algorithme de réconciliation de React d’optimiser les mises à jour de la liste.',
  },
  {
    id: 'react-3',
    categoryId: 'react',
    difficulty: 'Intermédiaire',
    question: 'Quand s’exécute la fonction passée à ce `useEffect` ?',
    codeSnippet: 'useEffect(() => {\n  fetchData();\n}, []);',
    options: [
      'À chaque re-rendu du composant',
      'Uniquement avant la destruction du composant',
      'Une seule fois juste après le montage initial',
      'Jamais, car le tableau est vide',
    ],
    correctIndex: 2,
    explanation:
      'Un tableau de dépendances vide `[]` indique à React de n’exécuter l’effet qu’au montage du composant.',
  },
  {
    id: 'react-4',
    categoryId: 'react',
    difficulty: 'Intermédiaire',
    question: 'Que faut-il absolument éviter avec un tableau stocké dans `useState` ?',
    options: [
      'Utiliser le spread operator `[...items, newItem]`',
      'Muter le tableau directement avec `items.push()` sans nouveau tableau',
      'Filtrer le tableau avec `.filter()`',
      'Lire `items.length` dans le JSX',
    ],
    correctIndex: 1,
    explanation:
      'React compare les références mémoire : si tu mutes le tableau existant, React peut ne pas détecter le changement et ne pas rafraîchir l’écran.',
  },
  {
    id: 'react-5',
    categoryId: 'react',
    difficulty: 'Débutant',
    question: 'En React Native, quel composant remplace principalement la balise HTML `<div>` ?',
    options: ['<View>', '<Box>', '<Container>', '<Section>'],
    correctIndex: 0,
    explanation:
      '`<View>` est le conteneur de base en React Native, équivalent d’un `<div>` en Flexbox.',
  },

  // ================= NODE.JS & API =================
  {
    id: 'node-1',
    categoryId: 'nodejs',
    difficulty: 'Débutant',
    question: 'Quel objet global Node.js donne accès aux variables d’environnement ?',
    options: ['window.env', 'process.env', 'global.config', 'system.env'],
    correctIndex: 1,
    explanation:
      '`process.env` contient les variables d’environnement du processus (comme `PORT`, `DATABASE_URL` ou `JWT_SECRET`).',
  },
  {
    id: 'node-2',
    categoryId: 'nodejs',
    difficulty: 'Intermédiaire',
    question: 'À quoi sert un middleware dans Express.js ?',
    options: [
      'À exécuter du code sur la requête/réponse avant d’atteindre la route finale',
      'À compiler du TypeScript en JavaScript',
      'À remplacer la base de données',
      'À héberger l’application sur Render',
    ],
    correctIndex: 0,
    explanation:
      'Un middleware reçoit `(req, res, next)` et sert par exemple à vérifier un token JWT, logger les requêtes ou parser le JSON.',
  },
  {
    id: 'node-3',
    categoryId: 'nodejs',
    difficulty: 'Débutant',
    question: 'Quel code HTTP est le plus adapté après la création réussie d’une ressource via `POST` ?',
    options: ['200 OK', '204 No Content', '201 Created', '301 Moved Permanently'],
    correctIndex: 2,
    explanation:
      'Le statut `201 Created` indique explicitement qu’une nouvelle ressource a été créée côté serveur.',
  },
  {
    id: 'node-4',
    categoryId: 'nodejs',
    difficulty: 'Intermédiaire',
    question: 'Quel est le rôle principal du fichier `package-lock.json` ?',
    options: [
      'Bloquer l’accès au code source',
      'Verrouiller les versions exactes des dépendances installées',
      'Lister les variables d’environnement secrètes',
      'Remplacer le fichier `package.json`',
    ],
    correctIndex: 1,
    explanation:
      'Il garantit que tous les développeurs et le serveur de production installent exactement les mêmes versions de paquets.',
  },
  {
    id: 'node-5',
    categoryId: 'nodejs',
    difficulty: 'Intermédiaire',
    question: 'Quelle méthode HTTP sert généralement à remplacer entièrement une ressource existante ?',
    options: ['POST', 'GET', 'PUT', 'OPTIONS'],
    correctIndex: 2,
    explanation:
      '`PUT` remplace une ressource entière (et est idempotente), tandis que `PATCH` sert à la modifier partiellement.',
  },

  // ================= GIT & GITHUB =================
  {
    id: 'git-1',
    categoryId: 'git',
    difficulty: 'Débutant',
    question: 'Quelle commande crée une nouvelle branche et bascule immédiatement dessus ?',
    options: [
      'git checkout -b ma-branche',
      'git branch ma-branche',
      'git merge ma-branche',
      'git push origin ma-branche',
    ],
    correctIndex: 0,
    explanation:
      '`git checkout -b nom` (ou `git switch -c nom`) crée la branche et te positionne dessus en une seule commande.',
  },
  {
    id: 'git-2',
    categoryId: 'git',
    difficulty: 'Intermédiaire',
    question: 'Quelle est la différence entre `git fetch` et `git pull` ?',
    options: [
      'Aucune, ce sont des alias exacts',
      '`fetch` récupère les infos du dépôt distant sans modifier tes fichiers locaux, `pull` fusionne en plus',
      '`pull` envoie ton code vers GitHub',
      '`fetch` supprime les branches locales obsolètes',
    ],
    correctIndex: 1,
    explanation:
      '`git pull` équivaut en pratique à faire `git fetch` suivi de `git merge` (ou `rebase`).',
  },
  {
    id: 'git-3',
    categoryId: 'git',
    difficulty: 'Débutant',
    question: 'À quoi sert le fichier `.gitignore` ?',
    options: [
      'À cacher l’historique des anciens commits',
      'À ignorer les erreurs TypeScript',
      'À empêcher Git de suivre certains fichiers ou dossiers (node_modules, .env...)',
      'À bloquer les Pull Requests',
    ],
    correctIndex: 2,
    explanation:
      'On y place les dépendances lourdes et les fichiers contenant des secrets (`.env`) pour ne jamais les pousser sur GitHub.',
  },
  {
    id: 'git-4',
    categoryId: 'git',
    difficulty: 'Intermédiaire',
    question: 'Quelle commande annule les modifications locales non commitées sur `index.ts` ?',
    options: [
      'git commit --undo index.ts',
      'git delete index.ts',
      'git clean index.ts',
      'git restore index.ts',
    ],
    correctIndex: 3,
    explanation:
      '`git restore <fichier>` restaure le fichier dans l’état du dernier commit.',
  },
  {
    id: 'git-5',
    categoryId: 'git',
    difficulty: 'Débutant',
    question: 'À quoi sert une Pull Request (PR) sur GitHub ?',
    options: [
      'À proposer, relire et valider des modifications avant de les fusionner dans une branche',
      'À télécharger Node.js automatiquement',
      'À sauvegarder la base de données',
      'À supprimer un dépôt GitHub',
    ],
    correctIndex: 0,
    explanation:
      'La Pull Request est le cœur du travail collaboratif : elle permet la revue de code et les tests avant le merge.',
  },

  // ================= SQL =================
  {
    id: 'sql-1',
    categoryId: 'sql',
    difficulty: 'Débutant',
    question: 'Quelle clause SQL permet de filtrer les lignes selon une condition ?',
    options: ['WHERE', 'ORDER BY', 'GROUP BY', 'LIMIT'],
    correctIndex: 0,
    explanation:
      '`WHERE` filtre les enregistrements avant tout regroupement ou tri.',
  },
  {
    id: 'sql-2',
    categoryId: 'sql',
    difficulty: 'Intermédiaire',
    question: 'Quelle est la différence entre `INNER JOIN` et `LEFT JOIN` ?',
    options: [
      '`LEFT JOIN` est réservé aux clés étrangères nulles',
      '`LEFT JOIN` conserve toutes les lignes de la table de gauche même sans correspondance à droite',
      '`INNER JOIN` renvoie toujours plus de lignes',
      'Il n’y a aucune différence',
    ],
    correctIndex: 1,
    explanation:
      'Avec `LEFT JOIN`, si aucune ligne ne correspond dans la table de droite, les colonnes de droite valent `NULL`.',
  },
  {
    id: 'sql-3',
    categoryId: 'sql',
    difficulty: 'Débutant',
    question: 'Comment trier des résultats du score le plus élevé au plus bas ?',
    options: [
      'SORT BY score HIGH',
      'ORDER BY score ASC',
      'ORDER BY score DESC',
      'GROUP BY score DESC',
    ],
    correctIndex: 2,
    explanation:
      '`DESC` signifie décroissant (descending), tandis que `ASC` (croissant) est la valeur par défaut.',
  },
  {
    id: 'sql-4',
    categoryId: 'sql',
    difficulty: 'Débutant',
    question: 'Quelle fonction SQL compte le nombre total de lignes d’une table `users` ?',
    options: ['SUM(*)', 'COUNT(*)', 'TOTAL(*)', 'LENGTH(*)'],
    correctIndex: 1,
    explanation:
      '`SELECT COUNT(*) FROM users;` retourne le nombre total d’enregistrements.',
  },
  {
    id: 'sql-5',
    categoryId: 'sql',
    difficulty: 'Avancé',
    question: 'Quelle clause permet de filtrer les groupes créés par un `GROUP BY` ?',
    options: ['WHERE', 'FILTER', 'LIMIT', 'HAVING'],
    correctIndex: 3,
    explanation:
      '`WHERE` filtre les lignes individuelles avant le regroupement, tandis que `HAVING` filtre les résultats agrégés après `GROUP BY`.',
  },
];

export function getQuestionsByCategory(categoryId: string): Question[] {
  return QUESTIONS.filter((q) => q.categoryId === categoryId);
}

export function getCategoryById(categoryId: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.id === categoryId);
}