# 03 - Vercel (mettre ton site en ligne)

## Pourquoi c'est utile
Vercel met ton application sur internet pour que tout le monde l'ouvre avec un lien. À chaque changement de ton code, il met le site à jour.

## Durée
Environ 20 minutes.

## Coût
Une offre gratuite Hobby existe, mais elle est réservée à un usage personnel et non commercial. Quand tu fais payer des clients ou que le site est une activité commerciale, il faut une offre payante (ou un autre hébergeur). Regarde https://vercel.com/pricing et les conditions actuelles avant de lancer.

## Étapes

### A. Inscris-toi
1. Va sur https://vercel.com/signup.
2. Choisis Continue with GitHub et accepte l'accès.
3. Si on te le demande, choisis l'offre Hobby tant que tu apprends ou testes seulement.

### B. Importe ton dépôt
1. Sur le tableau de bord Vercel, clique sur Add New, puis Project.
2. Trouve ton dépôt GitHub dans la liste. S'il manque, clique sur l'option pour ajuster les permissions GitHub et autorise Vercel à le voir.
3. Clique sur Import à côté.
4. Laisse les réglages détectés tels quels, sauf si ton IA t'a dit de les changer.

### C. Ajoute les variables d'environnement
Les variables d'environnement sont des réglages secrets que ton application lit, comme les valeurs de .env.local. Le site en ligne ne voit pas ton ordinateur, donc tu les recopies ici.
1. Sur l'écran d'import, ouvre Environment Variables.
2. Ajoute chaque nom et chaque valeur de ton fichier .env.local, un par un. Utilise ton propre fichier, pas le chat.
3. Ne partage jamais ces valeurs avec l'IA dans le chat.

### D. Déploie
1. Clique sur Deploy et attends la fin de la construction.
2. Quand c'est fini, clique sur le lien que Vercel affiche pour ouvrir ton site.

### E. Preview ou production
- **Production** : la vraie version publique, issue de ta branche principale (main).
- **Preview** : une version de test créée pour chaque changement sur une autre branche, avec son propre lien. Sers-t'en pour vérifier un changement avant qu'il soit public.

### F. Revenir en arrière si ça casse
1. Ouvre ton projet, puis le bloc du déploiement de production sur la page d'accueil du projet.
2. Clique sur Instant Rollback.
3. Choisis le déploiement précédent qui marchait, clique sur Continue, puis Confirm Rollback.
4. À noter : avec l'offre Hobby, tu ne peux revenir qu'au déploiement juste avant. Après un retour en arrière, les nouveaux envois ne passent pas en ligne tant que tu ne promeus pas un déploiement (bouton Manage sur le même bloc).

### G. Si tu changes une variable
Changer une variable ne modifie pas un site déjà en ligne. Demande à l'IA de redéployer, ou redéploie depuis l'onglet Deployments.

## C'est fini quand
Tu ouvres ton lien Vercel et tu vois ton application en ligne.

## Ensuite, dis à ton IA :
`Mon projet est déployé sur Vercel et le site s'ouvre. Ajoute l'adresse Vercel dans les Redirect URLs de Supabase et vérifie que la connexion marche en ligne.`
