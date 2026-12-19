# 02 - Supabase (base de données et comptes utilisateurs)

## Pourquoi c'est utile
Supabase garde les données de ton application (utilisateurs, commandes, publications) et gère l'inscription et la connexion. Sans lui, ton application oublie tout quand tu la fermes.

## Durée
Environ 20 minutes.

## Coût
Une offre gratuite existe. Regarde https://supabase.com/pricing pour ce qu'elle inclut et ses limites.

## Étapes

### A. Inscris-toi et crée un projet
1. Va sur https://supabase.com, clique sur Sign in, puis Continue with GitHub. Accepte l'accès.
2. Crée une organisation si Supabase le demande. Donne-lui un nom quelconque, par exemple ton nom. Choisis l'option personnelle ou gratuite si elle est proposée.
3. Clique sur New project.
4. Entre un nom de projet.
5. Entre un mot de passe de base de données. Utilise le bouton générateur s'il existe.
6. Enregistre ce mot de passe dans un gestionnaire de mots de passe tout de suite. Ne le colle jamais dans un chat et ne l'envoie jamais à ton IA.
7. Choisis une région proche de tes utilisateurs. Pour le Maroc, prends une région d'Europe proche, par exemple en Europe de l'Ouest.
8. Clique sur Create new project et attends quelques minutes.

### B. Trouve les deux valeurs dont ton application a besoin
Dans ton projet, cherche un bouton Connect en haut, ou les paramètres du projet (les noms de menus peuvent changer). Il te faut :
- **Project URL** : une adresse comme https://quelquechose.supabase.co
- **Clé publique** : appelée publishable key (commence par sb_publishable_) ou anon key sur les anciens projets. Dans les paramètres du projet, cherche API Keys.

La clé publique est faite pour le navigateur. Elle peut être dans ton application, à condition que les règles de ta base (Row Level Security) soient activées. Demande à ton IA de les mettre en place.

### C. La clé à ne JAMAIS partager
- **Secret key** (commence par sb_secret_) ou **service role key** sur les anciens projets.
- Elle peut lire et modifier toutes tes données et ignore toute protection.
- Ne la mets jamais dans le chat, dans une capture d'écran, sur GitHub, ni dans le code du navigateur.
- Si tu l'as collée quelque part par erreur : sur la même page API Keys, crée une nouvelle clé, change ton application pour l'utiliser, puis supprime l'ancienne.

### D. Mets les valeurs dans .env.local
Ton IA a préparé un fichier appelé .env.local dans ton projet. Il reste sur ton ordinateur et n'est pas envoyé sur GitHub.
1. Ouvre le dossier du projet, puis le fichier .env.local dans ton éditeur. (Le fichier peut être caché. Demande à l'IA de l'ouvrir.)
2. À côté de chaque nom, colle la valeur après le signe égal, sans espace ni guillemets.
3. Enregistre le fichier.
4. Ne colle PAS les valeurs dans le chat. Dis seulement "c'est fait" à l'IA.

### E. Pour plus tard : redirections de connexion
Quand ton site sera en ligne, la connexion devra connaître son adresse.
1. Dans Supabase, ouvre Authentication, puis URL Configuration.
2. Site URL : ton adresse principale (pour l'instant http://localhost:3000, plus tard l'adresse Vercel ou ton domaine).
3. Redirect URLs : ajoute les adresses où l'utilisateur peut revenir après la connexion, par exemple http://localhost:3000/** et ton adresse en ligne suivie de /**.
4. Enregistre.

## C'est fini quand
Ton projet apparaît actif dans le tableau de bord Supabase, et .env.local contient la Project URL et la clé publique (enregistrées, sans les avoir partagées dans le chat).

## Ensuite, dis à ton IA :
`J'ai rempli .env.local moi-même avec les valeurs Supabase. Vérifie que l'application se connecte à Supabase sans afficher aucune clé.`
